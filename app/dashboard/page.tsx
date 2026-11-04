"use client";

import { useState } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Id } from "../../convex/_generated/dataModel";
import Link from "next/link";
import {
  MapPin,
  Plane,
  CalendarDays,
  Wallet,
  ArrowRight,
  Trash2,
  Plus,
  Compass,
  Globe2,
} from "lucide-react";

const destinationImages: Record<string, string> = {
  paris: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1000",
  tokyo: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=1000",
  dubai: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1000",
  bali: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1000",
  london: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=1000",
  rome: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=1000",
  switzerland: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=1000",
  agra: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=1000",
  default: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1000",
};

const getDestinationImage = (destination: string) => {
  const name = destination.toLowerCase();

  const matchingDestination = Object.keys(destinationImages).find(
    (key) => key !== "default" && name.includes(key)
  );

  return destinationImages[matchingDestination || "default"];
};

export default function Dashboard() {
  const trips = useQuery(api.trips.getMyTrips);
  const deleteTrip = useMutation(api.trips.deleteTrip);

  const [deletingId, setDeletingId] =
    useState<Id<"TripTable"> | null>(null);

  const handleDelete = async (id: Id<"TripTable">) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this trip?"
    );

    if (!confirmDelete) return;

    try {
      setDeletingId(id);
      await deleteTrip({ id });
      alert("Trip deleted successfully!");
    } catch (error) {
      console.error("Delete error:", error);
      alert("Unable to delete trip.");
    } finally {
      setDeletingId(null);
    }
  };

  if (trips === undefined) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <Compass className="w-10 h-10 mx-auto mb-4 animate-pulse text-blue-600" />
          <p className="text-gray-600 font-medium">
            Loading your adventures...
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 py-12">

        {/* Dashboard Header */}
        <section className="bg-linear-to-r from-blue-700 to-indigo-600 rounded-3xl p-8 md:p-12 text-white mb-10 shadow-lg">

          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">

            <div>
              <div className="flex items-center gap-2 mb-4">
                <Globe2 className="w-5 h-5" />
                <span className="text-blue-100 text-sm font-medium">
                  YOUR PERSONAL TRAVEL SPACE
                </span>
              </div>

              <h1 className="text-3xl md:text-5xl font-bold mb-4">
                My Travel Dashboard
              </h1>

              <p className="text-blue-100 max-w-xl">
                Explore your saved adventures, manage your itineraries,
                and plan your next unforgettable journey with Kruz.ai.
              </p>
            </div>

            <Link
              href="/"
              className="inline-flex items-center gap-2 bg-white text-blue-700 px-6 py-3 rounded-xl font-semibold hover:bg-blue-50 transition"
            >
              <Plus size={19} />
              Create New Trip
            </Link>

          </div>
        </section>

        {/* Statistics */}
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">

          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm flex items-center gap-5">
            <div className="bg-blue-100 p-4 rounded-xl">
              <Plane className="text-blue-700 w-7 h-7" />
            </div>

            <div>
              <p className="text-gray-500 text-sm">
                Total Trips Created
              </p>

              <h2 className="text-3xl font-bold text-gray-900">
                {trips.length}
              </h2>
            </div>
          </div>

          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm flex items-center gap-5">
            <div className="bg-purple-100 p-4 rounded-xl">
              <MapPin className="text-purple-700 w-7 h-7" />
            </div>

            <div>
              <p className="text-gray-500 text-sm">
                Saved Destinations
              </p>

              <h2 className="text-3xl font-bold text-gray-900">
                {new Set(trips.map((trip) => trip.destination)).size}
              </h2>
            </div>
          </div>

        </section>

        {/* Trips Section */}
        <section>

          <div className="flex justify-between items-center mb-7">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                Your Saved Trips
              </h2>

              <p className="text-gray-500 mt-1">
                All your AI-generated travel itineraries in one place.
              </p>
            </div>
          </div>

          {/* Empty State */}
          {trips.length === 0 ? (

            <div className="bg-white border border-gray-200 rounded-3xl text-center py-20 px-6">

              <div className="bg-blue-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Compass className="w-10 h-10 text-blue-600" />
              </div>

              <h3 className="text-2xl font-bold text-gray-900">
                No trips planned yet!
              </h3>

              <p className="text-gray-500 mt-3 max-w-md mx-auto">
                Your next adventure is waiting. Create your first
                AI-powered travel itinerary with Kruz.ai.
              </p>

              <Link
                href="/"
                className="inline-flex items-center gap-2 mt-7 bg-blue-600 text-white px-7 py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
              >
                <Plus size={18} />
                Generate Your First Trip
              </Link>

            </div>

          ) : (

            /* Trip Cards */
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">

              {trips.map((trip) => (

                <div
                  key={trip._id}
                  className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >
                  {/* Destination Image */}
                  <div
                  className="h-48 relative bg-cover bg-center"
                  style={{
                    backgroundImage: `url("${getDestinationImage(trip.destination)}")`,
                     }}>
                      <div className="absolute inset-0 bg-black/30" />
                      <div className="absolute bottom-4 left-5 text-white">
                         <p className="text-sm font-medium text-white/80">
                         Your next adventure
                          </p>
                          <h3 className="text-2xl font-bold">
                            {trip.destination}
                            </h3>
                            </div>
                             <span className="absolute top-4 right-4 bg-white/20 backdrop-blur-md text-white text-xs px-3 py-1 rounded-full">
                              AI Generated
                              </span>
                              </div>
                 
                  {/* Card Content */}
                  <div className="p-6">

                    <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 mb-2">
                      Your Saved Destination
                    </p>

                    <p className="text-gray-500 text-sm line-clamp-3 mb-5">
                      {trip.summary}
                    </p>

                    <div className="space-y-3 border-t border-gray-100 pt-5">

                      <div className="flex items-center gap-3 text-gray-600">
                        <CalendarDays size={18} className="text-blue-600" />
                        <span className="text-sm">
                          {trip.duration} days
                        </span>
                      </div>

                      <div className="flex items-center gap-3 text-gray-600">
                        <Wallet size={18} className="text-green-600" />
                        <span className="text-sm">
                          {trip.estimatedBudget}
                        </span>
                      </div>

                    </div>

                    {/* Buttons */}
                    <div className="mt-6 space-y-3">

                      <Link
                        href={`/trip/${trip._id}`}
                        className="flex items-center justify-center gap-2 w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
                      >
                        View Itinerary
                        <ArrowRight size={18} />
                      </Link>

                      <button
                        onClick={() => handleDelete(trip._id)}
                        disabled={deletingId === trip._id}
                        className="flex items-center justify-center gap-2 w-full border border-red-200 text-red-600 py-3 rounded-xl font-medium hover:bg-red-50 transition disabled:opacity-50"
                      >
                        <Trash2 size={17} />
                        {deletingId === trip._id
                          ? "Deleting..."
                          : "Delete Trip"}
                      </button>

                    </div>

                  </div>

                </div>

              ))}

            </div>

          )}

        </section>

      </div>
    </main>
  );
}