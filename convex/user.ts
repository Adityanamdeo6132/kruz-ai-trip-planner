import { mutation } from "./_generated/server";
import { v } from "convex/values";

export const CreateNewUser = mutation({
  args: {
    name: v.string(),
    email: v.string(),
    imageUrl: v.string(),
    subscriptions: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const existingUser = await ctx.db
      .query("UserTable")
      .filter((q) => q.eq(q.field("email"), args.email))
      .collect();

    if (existingUser.length > 0) {
      return existingUser[0];
    }

    const userData = {
      name: args.name,
      email: args.email,
      imageUrl: args.imageUrl,
      subscriptions: args.subscriptions,
    };

    const result = await ctx.db.insert("UserTable", userData);
    return result;
  },
 
});