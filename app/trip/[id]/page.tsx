"use client";

import { useParams } from "next/navigation";
import { useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { Id } from "../../../convex/_generated/dataModel";

export default function TripDetails() {
  const params = useParams<{ id: string }>();

  const trip = useQuery(api.trips.getTripById, {
    id: params.id as Id<"TripTable">,
  });

  if (trip === undefined) {
    return (
      <main className="p-10 text-center">
        Loading your itinerary...
      </main>
    );
  }

  if (trip === null) {
    return (
      <main className="p-10 text-center">
        <h1 className="text-2xl font-bold">
          Trip not found
        </h1>
      </main>
    );
  }

  return (
    <main className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold mb-4">
        {trip.destination}
      </h1>

      <p className="text-gray-500 mb-5">
        {trip.duration} days
      </p>

      <p className="mb-8">{trip.summary}</p>

      <h2 className="text-2xl font-bold mb-5">
        Your Itinerary
      </h2>

      {trip.itinerary?.map((day: any, index: number) => (
        <div
          key={index}
          className="border rounded-xl p-6 mb-5"
        >
          <h3 className="text-xl font-bold mb-4">
            Day {day.day}: {day.title}
          </h3>

          {day.activities?.map(
            (activity: any, i: number) => (
              <div key={i} className="mb-4">
                <p className="font-semibold">
                  {activity.time} - {activity.place}
                </p>

                <p className="text-gray-600">
                  {activity.description}
                </p>
              </div>
            )
          )}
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
        {trip.travelTips?.map((tip: string, index: number) => (
          <li key={index}>{tip}</li>
        ))}
      </ul>
    </main>
  );
}