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
    issue: ["create"],
    projectInvitation: ["create"],
  ...ownerAc.statements,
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

        // --- 🚨 The fix is here 🚨 ---

        // 1. Get the actual permission statements from the role object.
        // If the library structure is different, you might need `role.statements`
        // or a similar property. Assuming the permissions map is directly on `role`
        // for now, but if that fails, try `role.statements`.
        // We'll use a type assertion to fix the type issue for now.
        // @ts-expect-error i cannot type the better auth ac statements
        const userRolePermissions = role.statements as (typeof statement);

        // --- -------------------- ---

        const requestedPermissions = args.permissions;

        // Use a more robust check on the role object structure
        if (!userRolePermissions) return false;

        for (const [resource, actions] of Object.entries(requestedPermissions)) {
          if (!actions || actions.length === 0) continue;

          // Access the allowed actions for the resource
          // The statement object is likely a Readonly<Record<string, Readonly<string[]>>>
          const allowedActions = userRolePermissions[resource as keyof typeof statement];

          // If the user's role doesn't have the resource defined, they lack permission
          if (!allowedActions) {
            // Since `better-auth` roles often only list explicitly allowed resources,
            // if the resource isn't defined, permission is implicitly denied.
            return false;
          }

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
