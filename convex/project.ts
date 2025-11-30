import { v } from "convex/values";
import { internalMutation, query } from "./_generated/server";
import { authComponent } from "./auth";
import { components } from "./_generated/api";

export const get = query({
  args: {
    organizationId: v.string(),
  },
  handler: async (ctx, args) => {
    const user = await authComponent.getAuthUser(ctx);

    if (!user) {
      return [];
    }

    const member = await ctx.runQuery(components.betterAuth.adapter.findOne, {
      model: "member",
      where: [
        { field: "userId", value: user.userId ?? user._id },
        { field: "organizationId", value: args.organizationId },
      ],
    });

    if (!member) {
      return [];
    }

    return await ctx.db
      .query("project")
      .filter((q) => q.eq(q.field("organizationId"), args.organizationId))
      .take(5);
  },
});

// Used to create automatically the first project of the organization
export const createFirst = internalMutation({
  args: {
    name: v.string(),
    userId: v.string(),
    organizationId: v.string(),
  },
  handler: async (ctx, args) => {
    const now = Date.now();

    const projectId = await ctx.db.insert("project", { ...args, createdAt: now, updatedAt: now });

    await ctx.db.insert("projectMember", { createdAt: now, role: "owner", projectId, organizationId: args.organizationId, userId: args.userId });
  },
});

export const getById = query({
  args: {
    projectId: v.string(),
  },
  handler: async (ctx, args) => {
    const user = await authComponent.getAuthUser(ctx);

    if (!user) {
      return [];
    }

    const project = await ctx.db
      .query("project")
      .filter((q) => q.eq(q.field("_id"), args.projectId))
      .unique();

    const member = await ctx.runQuery(components.betterAuth.adapter.findOne, {
      model: "member",
      where: [
        { field: "userId", value: user.userId ?? user._id },
        { field: "organizationId", value: project?.organizationId ?? "" },
      ],
    });

    if (!member) {
      return [];
    }

    return project;
  },
});
