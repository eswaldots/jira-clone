import { v } from "convex/values";
import { mutation } from "./_generated/server";
import { internal } from "./_generated/api";

export const create = mutation({
  args: {
    projectId: v.id("project"),
    organizationId: v.string(),
    maxUses: v.optional(v.number()),
    expiresAt: v.number(),
    role: v.string(),
  },
  handler: async (ctx, args) => {
    if (args.expiresAt <= Date.now()) {
      throw new Error("The expiration date cannot be before of the actual date");
    };

    const user = await ctx.auth.getUserIdentity();

    if (!user) {
      return [];
    }

    const hasPermission = await ctx.runQuery(internal.projectPermissions.hasPermission, { userId: user._id as string, projectId: args.projectId, permissions: { projectInvitation: ["create"] } })

    if (!hasPermission) {
      return [];
    }

    return await ctx.db.insert("projectInvitation", { ...args, createdAt: Date.now(), createdBy: user._id as string });
  }
})
