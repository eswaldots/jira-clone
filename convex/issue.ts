import { v } from "convex/values";
import { components, internal } from "./_generated/api";
import { mutation, query } from "./_generated/server";
import { authComponent } from "./auth";

export const create = mutation({
  args: {
    name: v.string(),
    description: v.optional(v.string()),
    priority: v.union(
      v.literal("urgent"),
      v.literal("high"),
      v.literal("medium"),
      v.literal("low")
    ),
    startDate: v.optional(v.number()),
    targetDate: v.optional(v.number()),
    state: v.optional(v.id("state")),
    attachments: v.array(v.string()),
    sequenceId: v.optional(v.string()),
    organizationId: v.string(),
    projectId: v.id("project"),
    parentId: v.optional(v.id("issue")),
  },
  handler: async (ctx, args) => {
    const user = await authComponent.getAuthUser(ctx);

    if (!user) {
      return [];
    }

    const hasPermission = await ctx.runQuery(internal.projectPermissions.hasPermission, { userId: user._id, projectId: args.projectId, permissions: { issue: ["create"] } })

    if (!hasPermission) {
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
    const now = Date.now();

    await ctx.db.insert("issue", {
      ...args,
      createdAt: now,
      updatedAt: now,
      createdBy: user?._id,
      updatedBy: user?._id,
    });
  },
});

export const list = query({
  args: {
    search: v.optional(v.string()),
  },
  handler: async (ctx) => {
    const issue = await ctx.db.query("issue").collect();

    const issues = await Promise.all(
      issue.map(async (issue) => {
        return {
          ...issue,
          state: issue.state ? await ctx.db.get(issue.state) : undefined,
          createdBy: issue.createdBy
            ? await authComponent.getAnyUserById(ctx, issue.createdBy)
            : undefined,
        };
      })
    );

    return issues;
  },
});
