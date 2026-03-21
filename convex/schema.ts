import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    // Base
    clerkId: v.string(),
    email: v.string(),
    profileComplete: v.boolean(),

    // Universal
    fullName: v.optional(v.string()),
    role: v.optional(v.union(v.literal("patient"), v.literal("caregiver"))),
    age: v.optional(v.number()),
    sex: v.optional(v.union(v.literal("male"), v.literal("female"))),

    // Patient only
    dialysisType: v.optional(v.string()),
  }).index("by_clerk_id", ["clerkId"]),
});
