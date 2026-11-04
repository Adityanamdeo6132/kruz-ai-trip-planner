
import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";
import arcjet, { fixedWindow } from "@arcjet/next";

const aj = arcjet({
  key: process.env.ARCJET_KEY!,
  rules: [
    fixedWindow({
      mode: "LIVE",
      window: "1m",
      max: 5,
    }),
  ],
});

const apiKey = process.env.GEMINI_API_KEY;

const ai = new GoogleGenAI({
  apiKey: apiKey || "",
});

const sleep = (ms: number) =>
  new Promise((resolve) => setTimeout(resolve, ms));

export async function POST(request: Request) {
  try {
        // Arcjet rate-limit protection
    const decision = await aj.protect(request);

    console.log("Arcjet decision:", decision.conclusion);

    if (decision.isErrored()) {
      console.error("Arcjet protection error:", decision.reason);
    }

    if (decision.isDenied()) {
      return NextResponse.json(
        {
          error: "Too many requests. Please try again later.",
        },
        { status: 429 }
      );
    }
    // 1. Check API key
    if (!apiKey) {
      return NextResponse.json(
        { error: "Gemini API key is missing. Check your .env.local file." },
        { status: 500 }
      );
    }

    // 2. Read and validate prompt
    const body = await request.json();
    const prompt = body?.prompt;

    if (!prompt || typeof prompt !== "string" || !prompt.trim()) {
      return NextResponse.json(
        { error: "Please provide your travel requirements." },
        { status: 400 }
      );
    }

let responseText: string | undefined;
let lastError: unknown;

    // 3. Generate trip with up to 3 attempts
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        const response = await ai.models.generateContent({
          model: "gemini-3.5-flash",

          contents: `
            You are an expert AI travel planner.

            Create a detailed, practical and realistic travel itinerary
            based on the following travel requirements:

            ${prompt}

            Return ONLY valid JSON. Do not include Markdown
            code fences or any text outside the JSON.

            Use exactly this structure:

            {
              "destination": "Destination name",
              "duration": "Number of days",
              "summary": "Short trip summary",
              "itinerary": [
                {
                  "day": 1,
                  "title": "Day title",
                  "activities": [
                    {
                      "time": "Morning",
                      "place": "Place name",
                      "description": "Activity description"
                    }
                  ]
                }
              ],
              "estimatedBudget": "Estimated budget",
              "travelTips": ["Tip 1", "Tip 2"]
            }
          `,

          config: {
            responseMimeType: "application/json",
          },
        });

        responseText = response.text;
        break;

      } catch (error) {
        lastError = error;

        const status =
          typeof error === "object" &&
          error !== null &&
          "status" in error
            ? Number(error.status)
            : 0;

        // Retry only temporary errors
        if (![429, 500, 502, 503, 504].includes(status)) {
          throw error;
        }

        if (attempt === 3) {
          throw error;
        }

        console.log(
          `Gemini attempt ${attempt} failed. Retrying in ${attempt * 2} seconds...`
        );

        await sleep(attempt * 2000);
      }
    }

    // 4. Check Gemini response
    if (!responseText) {
      throw lastError || new Error("Gemini returned an empty response.");
    }

    // 5. Convert response into JSON
    const tripData = JSON.parse(responseText);

    // 6. Send generated trip to frontend
    return NextResponse.json(tripData);

  } catch (error) {
    console.error("Trip generation error:", error);

    const status =
      typeof error === "object" &&
      error !== null &&
      "status" in error
        ? Number(error.status)
        : 500;

    if ([429, 500, 502, 503, 504].includes(status)) {
      return NextResponse.json(
        {
          error:
            "Gemini is temporarily busy. Please try again in a few moments.",
        },
        { status: 503 }
      );
    }

    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "An unexpected error occurred. Please try again.",
      },
      { status: 500 }
    );
  }
}
