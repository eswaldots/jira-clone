import { createClient, type GenericCtx } from "@convex-dev/better-auth";
import authSchema from "./betterAuth/schema";
import { convex } from "@convex-dev/better-auth/plugins";
import { components, internal } from "./_generated/api";
import { DataModel } from "./_generated/dataModel";
import { requireRunMutationCtx } from "@convex-dev/better-auth/utils";
import { query } from "./_generated/server";
import { betterAuth } from "better-auth";
import { organization } from "better-auth/plugins";
import { admin } from "better-auth/plugins";
import { apiKey } from "better-auth/plugins";
import { multiSession } from "better-auth/plugins";
import { ac, member, owner, admin as adminRole } from "./permissions";

const siteUrl = process.env.SITE_URL!;

// The component client has methods needed for integrating Convex with Better Auth,
// as well as helper methods for general use.
export const authComponent = createClient<DataModel, typeof authSchema>(
  components.betterAuth,
  {
    local: {
      schema: authSchema,
    },
  }
);

export const createAuth = (
  ctx: GenericCtx<DataModel>,
  { optionsOnly } = { optionsOnly: false },
) => {
  return betterAuth({
    // disable logging when createAuth is called just to generate options.
    // this is not required, but there's a lot of noise in logs without it.
    logger: {
      disabled: optionsOnly,
    },
    user: {
      deleteUser: {
        enabled: true
      }
    },
    baseURL: siteUrl,
    database: authComponent.adapter(ctx),
    // Configure simple, non-verified email/password to get started
    emailAndPassword: {
      enabled: true,
      requireEmailVerification: false,
    },
    plugins: [
      // The Convex plugin is required for Convex compatibility
      convex(),
      organization({
        organizationHooks: {
          afterCreateOrganization: async (options) => {
            await requireRunMutationCtx(ctx).runMutation(internal.project.createFirst, { name: "My first project", userId: options.user.id, organizationId: options.organization.id })
          },
        },
        ac,
        roles: {
          owner,
          admin: adminRole,
          member,
        }
      }),
      admin(),
      apiKey(),
      multiSession()
    ],
  });
};

// Example function for getting the current user
// Feel free to edit, omit, etc.
export const getCurrentUser = query({
  args: {},
  handler: async (ctx) => {
    return authComponent.getAuthUser(ctx);
  },
});
