"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { HeroVideoDialog } from "@/components/ui/hero-video-dialog";
import { useUser } from "@clerk/nextjs";
import {
  Globe2,
  Send,
  Plane,
  MapPin,
  Hotel,
  ArrowDown,
  Loader2,
  Sparkles,
  Compass,
  Wallet,
} from "lucide-react";
import { useRouter } from "next/navigation";

const suggestions = [
  {
    title: "Plan a trip to Paris for 5 days",
    icon: <Globe2 className="w-5 h-5 text-blue-500" />,
  },
  {
    title: "Suggest budget-friendly destinations",
    icon: <Wallet className="w-5 h-5 text-green-500" />,
  },
  {
    title: "Plan a family vacation in India",
    icon: <MapPin className="w-5 h-5 text-red-500" />,
  },
  {
    title: "Find hotels and attractions",
    icon: <Hotel className="w-5 h-5 text-yellow-500" />,
  },
];

function Hero() {
  const { user, isLoaded } = useUser();
  const router = useRouter();

  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerateTrip = async () => {
    if (!isLoaded) return;

    if (!user) {
      router.push("/sign-in");
      return;
    }

    if (!prompt.trim()) {
      alert("Please describe your travel plan first.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch("/api/generate-trip", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt }),
      });

      const responseText = await response.text();

      console.log("API Status:", response.status);
      console.log("API Response:", responseText);

      let data;

      try {
        data = JSON.parse(responseText);
      } catch {
        throw new Error(
          "The API returned an invalid response. Check the server terminal."
        );
      }

      if (!response.ok) {
        throw new Error(data.error || "Failed to generate trip.");
      }

      sessionStorage.removeItem("savedGeneratedTrip");
      sessionStorage.setItem(
        "generatedTrip",
        JSON.stringify(data)
      );

      router.push("/create-trip");
    } catch (error) {
      console.error("Trip generation error:", error);

      alert(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="w-full bg-white">

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-5 pt-24 pb-16">

        <div className="text-center max-w-4xl mx-auto">

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-sm font-medium mb-7">
            <Sparkles size={16} />
            AI-Powered Travel Planning
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-gray-900 leading-tight">
            Hey,  I’m  Kruz.ai
            <br />
            <span className="text-blue-700">
              Your AI Travel Planner
            </span>
          </h1>

          {/* Description */}
          <p className="text-gray-500 text-base sm:text-lg md:text-xl mt-7 max-w-2xl mx-auto leading-relaxed">
            Tell Kruz.ai where you want to go. Get personalized
            travel itineraries, destination recommendations and
            budget estimates powered by AI.
          </p>

        </div>

        {/* Prompt Box */}
        <div className="max-w-4xl mx-auto mt-12">

          <div className="bg-white border border-gray-200 rounded-3xl shadow-xl shadow-blue-100/40 p-4 sm:p-6">

            <div className="flex items-center gap-2 mb-4 text-gray-700">
              <Compass className="w-5 h-5 text-blue-600" />
              <span className="font-semibold">
                Where would you like to go?
              </span>
            </div>

            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Example: Plan a 5-day trip from India to Paris with sightseeing, hotels and a moderate budget..."
              className="w-full min-h-32 resize-none border-0 outline-none focus:ring-0 text-gray-800 text-base sm:text-lg placeholder:text-gray-400 bg-transparent"
              disabled={loading}
            />

            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 border-t border-gray-100 pt-4">

              <p className="text-xs sm:text-sm text-gray-400">
                Describe your destination, duration and budget.
              </p>

              <Button
                onClick={handleGenerateTrip}
                disabled={!isLoaded || loading || !prompt.trim()}
                className="w-full sm:w-auto rounded-xl px-7 py-6 bg-blue-700 hover:bg-blue-800 text-white font-semibold"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin mr-2" />
                    Generating...
                  </>
                ) : (
                  <>
                    Generate My Trip
                    <Send className="w-4 h-4 ml-2" />
                  </>
                )}
              </Button>

            </div>

          </div>

          {/* Loading Message */}
          {loading && (
            <p className="text-center text-blue-600 mt-5 text-sm animate-pulse">
              Kruz.ai is preparing your personalized travel itinerary...
            </p>
          )}

        </div>

        {/* Suggestions */}
        <div className="max-w-5xl mx-auto mt-9">

          <p className="text-center text-gray-500 text-sm mb-5">
            Need inspiration? Try one of these ideas.
          </p>

          <div className="flex flex-wrap justify-center gap-3">

            {suggestions.map((item, index) => (
              <button
                key={index}
                type="button"
                disabled={loading}
                onClick={() => setPrompt(item.title)}
                className="flex items-center gap-2 px-4 py-3 bg-white border border-gray-200 rounded-xl text-gray-700 text-sm hover:border-blue-400 hover:bg-blue-50 transition disabled:opacity-50"
              >
                {item.icon}
                {item.title}
              </button>
            ))}

          </div>

        </div>

      </section>

      {/* How It Works */}
      <section className="bg-gray-50 py-16 px-5">

        <div className="max-w-6xl mx-auto text-center">

          <div className="inline-flex items-center gap-2 text-blue-700 font-semibold text-sm mb-4">
            <Sparkles size={16} />
            SIMPLE. SMART. PERSONALIZED.
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Travel Planning Made Simple
          </h2>

          <p className="text-gray-500 mt-4 max-w-xl mx-auto">
            From your first idea to a complete itinerary,
            Kruz.ai makes planning easier.
          </p>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 mt-12">

            <div className="bg-white rounded-2xl p-7 border border-gray-100 shadow-sm">
              <div className="bg-blue-50 w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-5">
                <MapPin className="w-7 h-7 text-blue-600" />
              </div>

              <h3 className="font-bold text-lg mb-2">
                Choose Your Destination
              </h3>

              <p className="text-gray-500 text-sm leading-relaxed">
                Tell us where you want to travel and share
                your preferences.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-7 border border-gray-100 shadow-sm">
              <div className="bg-purple-50 w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-5">
                <Sparkles className="w-7 h-7 text-purple-600" />
              </div>

              <h3 className="font-bold text-lg mb-2">
                Let AI Plan Your Trip
              </h3>

              <p className="text-gray-500 text-sm leading-relaxed">
                Get a personalized itinerary with activities,
                estimated budgets and travel tips.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-7 border border-gray-100 shadow-sm">
              <div className="bg-green-50 w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-5">
                <Plane className="w-7 h-7 text-green-600" />
              </div>

              <h3 className="font-bold text-lg mb-2">
                Save Your Adventure
              </h3>

              <p className="text-gray-500 text-sm leading-relaxed">
                Access your saved itineraries anytime
                through your personal dashboard.
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* Video Section */}
      <section className="py-16 px-5">

        <div className="max-w-6xl mx-auto text-center">

          <h2 className="text-3xl font-bold text-gray-900">
            See How Kruz.ai Works
          </h2>

          <p className="text-gray-500 mt-3 mb-9">
            Discover a simpler way to plan your next adventure.
          </p>

          <div className="flex justify-center">
            <HeroVideoDialog
              className="block dark:hidden w-full max-w-4xl"
              animationStyle="from-center"
              videoSrc="https://www.example.com/dummy-video"
              thumbnailSrc="https://mma.prnewswire.com/media/2401528/1_MindtripProduct.jpg?p=facebook"
              thumbnailAlt="AI Trip Planner Preview"
            />
          </div>

        </div>

      </section>

    </main>
  );
}

export default Hero;