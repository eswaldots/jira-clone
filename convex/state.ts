import { v } from "convex/values";
import { components } from "./_generated/api";
import { mutation, query } from "./_generated/server";
import { authComponent } from "./auth";

export const create = mutation({
  args:
    v.object({
      name: v.string(),
      description: v.optional(v.string()),    // Opcional
      color: v.string(),                      // Ej: "#FFAA11"
      slug: v.optional(v.string()),           // Opcional
      projectId: v.id("project"),
      organizationId: v.string(),
    })
  ,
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
    const now = Date.now();

    await ctx.db.insert("state", { ...args, createdAt: now, updatedAt: now, createdBy: user._id });
  }
})

export const list = query({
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
      .query("state")
      .filter((q) => q.eq(q.field("organizationId"), args.organizationId))
      .collect();
  },
});
