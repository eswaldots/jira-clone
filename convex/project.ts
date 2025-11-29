import { v } from "convex/values";
import { internalMutation } from "./_generated/server";

// Used to create automatically the first project of the organization
export const createFirst = internalMutation({
  args: {
    name: v.string(),
    userId: v.string(),
    organizationId: v.string(),
  },
  handler: async (ctx, args) => {
    const now = Date.now();

    await ctx.db.insert("project", { ...args, createdAt: now, updatedAt: now });
  },
})
