import { v } from "convex/values";
import { components } from "./_generated/api";
import { mutation, query } from "./_generated/server";
import { authComponent } from "./auth";
import { issueSchema } from "./schema";

export const create = mutation({
  args: issueSchema,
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

    await ctx.db.insert("issue", { ...args, createdAt: now, updatedAt: now });
  }
})

export const list = query({
  args: {
    search: v.optional(v.string())
  },
  handler: async (ctx) => {
    return await ctx.db.query("project").collect();
  }
})
