import { ConvexError, v } from "convex/values";
import { internalMutation, mutation, query } from "./_generated/server";
import {  components, internal } from "./_generated/api";
import { authComponent, createAuth } from "./auth";

export const create = mutation({
  args: {
    projectId: v.id("project"),
    organizationId: v.string(),
    maxUses: v.optional(v.number()),
    expiresAt: v.number(),
    role: v.string(),
  },
  handler: async (ctx, args) => {
    if (args.expiresAt >= Date.now()) {
      throw new ConvexError("The expiration date cannot be before of the actual date");
    };

    const user = await ctx.auth.getUserIdentity();

    if (!user) {
      return [];
    }

    const hasPermission = await ctx.runQuery(internal.projectPermissions.hasPermission, { userId: user.subject, projectId: args.projectId, permissions: { projectInvitation: ["create"] } })

    if (!hasPermission) {
        throw new ConvexError("You not have permission to perform this action")
    }

    const id = await ctx.db.insert("projectInvitation", { ...args, createdAt: Date.now(), createdBy: user.subject as string });

    return id;
  }
})

export const getById = query({
    args: {
       invitationId: v.id("projectInvitation"),
    },
    handler: async (ctx, args) => {
        const invitation = await ctx.db.get(args.invitationId)

        if (!invitation) return undefined;

        return {
            project: await ctx.db.get(invitation.projectId),
                ...invitation
        }
    }
})

export const accept = internalMutation({
  args: {
      invitationId: v.id("projectInvitation"),
          userId: v.string(),
  },
  handler: async (ctx, args)  => {
      const invitation = await ctx.db.get(args.invitationId);
      const {  auth } = await authComponent.getAuth(createAuth, ctx)

      if (!invitation) {
          throw new ConvexError("Invitation not found")
      }

      if (invitation?.expiresAt <= Date.now()) {
          throw new ConvexError("Invitation expired")
      };

      const uses = await ctx.db.query("projectInvitationUses").withIndex("by_invitation_id", (q) => q.eq("invitationId", invitation._id)).collect();

      if (invitation?.maxUses === undefined) {
          await auth.api.addMember({
              body: {
                  userId: args.userId,
                  role: "member",
                  organizationId: invitation?.organizationId,
              },
          });

          await ctx.db.insert("projectMember", { createdAt: Date.now(), organizationId: invitation?.organizationId, projectId: invitation?.projectId, role: invitation?.role as "admin", userId: args.userId })

          return await ctx.db.insert("projectInvitationUses", { aceptedAt: Date.now(), invitationId: invitation?._id, userId: args.userId })
      }

      if (!uses) {
          return true
      }

      if (uses.length >= invitation?.maxUses) {
          return false
      }

          return true
  }
});
