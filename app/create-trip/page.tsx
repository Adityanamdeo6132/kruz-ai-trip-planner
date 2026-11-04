"use client";

import { useEffect, useRef, useState } from "react";
import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";

type Trip = {
  destination: string;
  duration: string | number;
  summary: string;
  itinerary: {
    day: number;
    title: string;
    activities: {
      time: string;
      place: string;
      description: string;
    }[];
  }[];
  estimatedBudget: string;
  travelTips: string[];
};

export default function CreateTrip() {
  const saveTrip = useMutation(api.trips.saveTrip);

  const [trip, setTrip] = useState<Trip | null>(null);
  const [saveStatus, setSaveStatus] = useState("Loading trip...");
  const [error, setError] = useState("");

  const saveStarted = useRef(false);

  useEffect(() => {
    const savedTrip = sessionStorage.getItem("generatedTrip");

    if (!savedTrip) {
      setSaveStatus("No trip found.");
      return;
    }

    let tripData: Trip;

    try {
      tripData = JSON.parse(savedTrip);
      setTrip(tripData);
    } catch {
      setError("Unable to read your generated trip.");
      setSaveStatus("Failed");
      return;
    }

    const previouslySaved = sessionStorage.getItem(
      "savedGeneratedTrip"
    );

    if (previouslySaved === savedTrip) {
      setSaveStatus("Trip saved successfully!");
      return;
    }

    if (saveStarted.current) return;

    saveStarted.current = true;
    setSaveStatus("Saving your trip...");

    saveTrip({
      destination: tripData.destination,
      duration: String(tripData.duration),
      summary: tripData.summary,
      itinerary: tripData.itinerary,
      estimatedBudget: tripData.estimatedBudget,
      travelTips: tripData.travelTips,
    })
      .then(() => {
        sessionStorage.setItem("savedGeneratedTrip", savedTrip);
        setSaveStatus("Trip saved successfully!");
      })
      .catch((err) => {
        console.error("Convex save error:", err);
        setError(err.message || "Unable to save your trip.");
        setSaveStatus("Save failed");
      });
  }, [saveTrip]);

  if (!trip) {
    return (
      <main className="p-10 text-center">
        <h1 className="text-2xl font-bold">
          {error || saveStatus}
        </h1>
      </main>
    );
  }

  return (
    <main className="max-w-4xl mx-auto p-8">

      <h1 className="text-4xl font-bold mb-4">
        {trip.destination}
      </h1>

      <p className="text-gray-600 mb-4">
        {trip.duration} days
      </p>

      <p className="mb-6">{trip.summary}</p>

      <div className="mb-8">
        <p className="font-semibold">{saveStatus}</p>
        {error && (
          <p className="text-red-500 mt-2">{error}</p>
        )}
      </div>

      <h2 className="text-2xl font-bold mb-4">
        Your Itinerary
      </h2>

      {trip.itinerary?.map((day, index) => (
        <div
          key={index}
          className="border rounded-xl p-5 mb-5"
        >
          <h3 className="text-xl font-semibold mb-3">
            Day {day.day}: {day.title}
          </h3>

          {day.activities?.map((activity, i) => (
            <div key={i} className="mb-4">
              <p className="font-semibold">
                {activity.time} - {activity.place}
              </p>

              <p>{activity.description}</p>
            </div>
          ))}
        </div>
      ))}

      <h2 className="text-2xl font-bold mt-8 mb-3">
        Estimated Budget
      </h2>

      <p>{trip.estimatedBudget}</p>

      <h2 className="text-2xl font-bold mt-8 mb-3">
        Travel Tips
      </h2>

      <ul className="list-disc pl-6">
        {trip.travelTips?.map((tip, index) => (
          <li key={index}>{tip}</li>
        ))}
      </ul>

    </main>
  );
}