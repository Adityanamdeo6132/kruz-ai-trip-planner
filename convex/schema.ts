import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  //User Information Table
    UserTable: defineTable({
    name: v.string(),
    imageUrl: v.string(),
    email: v.string(),
    subscriptions: v.optional(v.string())
  }),
 // Generated trip information
  TripTable: defineTable({
    userId: v.string(),
    destination: v.string(),
    duration: v.string(),
    summary: v.string(),
    itinerary: v.any(),
    estimatedBudget: v.string(),
    travelTips: v.array(v.string()),
    createdAt: v.number(),
  }).index("by_user", ["userId"]),
});