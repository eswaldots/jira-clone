import { createAccessControl } from "better-auth/plugins/access";
import { ownerAc } from 'better-auth/plugins/organization/access'
import { internalQuery } from "./_generated/server";
import { v } from "convex/values";

const statement = {
  projectInvitation: ["create"],
  issue: ["create"],
} as const;

export const ac = createAccessControl(statement);

export const member = ac.newRole({
  issue: ["create"],
});

export const viewer = ac.newRole({
  projectInvitation: [],
  issue: []
});

export const admin = ac.newRole({
  projectInvitation: ["create"]
});

export const owner = ac.newRole({
  ...ownerAc.statements,
  issue: ["create"],
  projectInvitation: ["create"],
});

export const hasPermission = internalQuery({
  args: {
    userId: v.string(),
    projectId: v.id("project"),
    permissions: v.object({
      issue: v.optional(v.array(v.string())),
      projectInvitation: v.optional(v.array(v.string())),
    }),
  },
  handler: async (ctx, args) => {
    const projectMember = await ctx.db
      .query("projectMember")
      .withIndex("byProjectAndUser", (q) =>
        q.eq("projectId", args.projectId).eq("userId", args.userId)
      )
      .unique();

    if (!projectMember) {
      return false;
    }

    const roles = { admin, owner, member, viewer };
    const roleName = projectMember.role as keyof typeof roles;
    const role = roles[roleName];

    if (!role) return false;

    type ResourceActions = string[];
    type AccessMap = Record<string, ResourceActions | undefined>;

    const requestedPermissions = args.permissions;
    const userRolePermissions = role as unknown as AccessMap;

    for (const [resource, actions] of Object.entries(requestedPermissions)) {
      if (!actions) continue;

      const allowedActions = userRolePermissions[resource];

      // If the user's role doesn't have the resource defined, they lack permission
      if (!allowedActions) return false;

      // Check if all requested actions are present in the allowed actions
      for (const action of actions) {
        if (!allowedActions.includes(action)) {
          return false;
        }
      }
    }

    return true;
  },
})
