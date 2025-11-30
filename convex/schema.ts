import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export const issueSchema = {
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
  createdBy: v.string(),
  updatedBy: v.string(),
  createdAt: v.number(),
  updatedAt: v.number(),
};

export const issueAssignementSchema = v.object({
  issueId: v.id("issue"),
  assigneeId: v.string(),
  projectId: v.id("project"),
  organizationId: v.id("organizationId"),
  createdBy: v.string(),
  createdAt: v.number(),
  updatedAt: v.number(),
});

export const stateSchema = v.object({
  createdBy: v.string(),
  updatedBy: v.optional(v.string()), // Opcional
  createdAt: v.optional(v.number()),
  updatedAt: v.optional(v.number()),
  name: v.string(),
  description: v.optional(v.string()), // Opcional
  color: v.string(), // Ej: "#FFAA11"
  slug: v.optional(v.string()), // Opcional
  projectId: v.id("project"),
  organizationId: v.string(),
});

// The schema is entirely optional.
// You can delete this file (schema.ts) and the
// app will continue to work.
// The schema provides more precise TypeScript types.
export default defineSchema({
  project: defineTable({
    name: v.string(),
    image: v.optional(v.string()),
    userId: v.string(),
    organizationId: v.string(),
    createdAt: v.number(),
    updatedAt: v.number(),
  }).index("userId", ["userId"]),
  projectMember: defineTable({
    projectId: v.id("project"),
    userId: v.string(),
    organizationId: v.string(),
    role: v.union(v.literal("admin"), v.literal("owner"), v.literal("viewer"), v.literal("member")),
    createdAt: v.number(),
  }).index("byProjectAndUser", ["projectId", "userId"]),
  projectInvitation: defineTable({
    projectId: v.id("project"),
    organizationId: v.string(),
    maxUses: v.optional(v.number()),
    createdBy: v.string(),
    expiresAt: v.number(),
    role: v.string(),
    createdAt: v.number(),
  }),
  projectInvitationUses: defineTable({
    invitationId: v.id("projectInvitation"),
    userId: v.string(),
    aceptedAt: v.number(),
  }).index("by_invitation_id", ["invitationId"]),
  issue: defineTable(issueSchema),
  state: defineTable(stateSchema),
});
