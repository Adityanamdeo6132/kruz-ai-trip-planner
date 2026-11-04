import { mutation, query } from "./_generated/server";
import { v } from "convex/values";


// Get all trips belonging to the logged-in user
export const getMyTrips = query({
  args: {},

  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();

    if (!identity) {
      return [];
    }

    return await ctx.db
      .query("TripTable")
      .withIndex("by_user", (q) =>
        q.eq("userId", identity.subject)
      )
      .order("desc")
      .collect();
  },
});

export const saveTrip = mutation({
  args: {
    destination: v.string(),
    duration: v.string(),
    summary: v.string(),
    itinerary: v.any(),
    estimatedBudget: v.string(),
    travelTips: v.array(v.string()),
  },

  handler: async (ctx, args) => {
    // Get the currently authenticated user
    const identity = await ctx.auth.getUserIdentity();

    if (!identity) {
      throw new Error("You must be logged in to save a trip.");
    }

    // Save trip in Convex database
    const tripId = await ctx.db.insert("TripTable", {
      userId: identity.subject,
      destination: args.destination,
      duration: args.duration,
      summary: args.summary,
      itinerary: args.itinerary,
      estimatedBudget: args.estimatedBudget,
      travelTips: args.travelTips,
      createdAt: Date.now(),
    });

    return tripId;
  },
});

export const getTripById = query({
  args: {
    id: v.id("TripTable"),
  },

  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();

    if (!identity) {
      return null;
    }

    const trip = await ctx.db.get(args.id);

    if (!trip || trip.userId !== identity.subject) {
      return null;
    }

    return trip;
  },
});

export const deleteTrip = mutation({
  args: {
    id: v.id("TripTable"),
  },

  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();

    if (!identity) {
      throw new Error("You must be logged in.");
    }

    const trip = await ctx.db.get(args.id);

    if (!trip || trip.userId !== identity.subject) {
      throw new Error("Trip not found or unauthorized.");
    }

    await ctx.db.delete(args.id);

    return true;
  },
});

