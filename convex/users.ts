import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const createOrGetUser = mutation({
  args: {
    clerkId: v.string(),
    email: v.string(),
  },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query("users")
      .withIndex("by_clerk_id", (q) => q.eq("clerkId", args.clerkId))
      .first();

    if (existing) {
      return { isNew: false };
    }

    await ctx.db.insert("users", {
      clerkId: args.clerkId,
      email: args.email,
      profileComplete: false,
    });

    return { isNew: true };
  },
});

export const setupProfile = mutation({
  args: {
    clerkId: v.string(),
    fullName: v.string(),
    age: v.number(),
    sex: v.union(v.literal("male"), v.literal("female")), // ✅ lowercase
    role: v.union(v.literal("patient"), v.literal("caregiver")), // ✅ lowercase
    dialysisType: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const user = await ctx.db
      .query("users")
      .withIndex("by_clerk_id", (q) => q.eq("clerkId", args.clerkId))
      .first();

    if (!user) throw new Error("User not found");

    await ctx.db.patch(user._id, {
      fullName: args.fullName,
      age: args.age,
      sex: args.sex,
      role: args.role,
      dialysisType: args.dialysisType,
      profileComplete: true,
    });

    return { role: args.role };
  },
});

export const getUser = query({
  args: { clerkId: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("users")
      .withIndex("by_clerk_id", (q) => q.eq("clerkId", args.clerkId))
      .first();
  },
});
