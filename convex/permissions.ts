import { createAccessControl } from "better-auth/plugins/access";
import { defaultStatements, adminAc, ownerAc, memberAc } from 'better-auth/plugins/organization/access'

const statement = {
  ...defaultStatements,
  projectInvitation: ["create"],
} as const;

export const ac = createAccessControl(statement);

export const member = ac.newRole({
  ...memberAc.statements
});

export const viewer = ac.newRole({});

export const admin = ac.newRole({
  ...adminAc.statements,
  projectInvitation: ["create"]
});

export const owner = ac.newRole({
  ...ownerAc.statements,
  projectInvitation: ["create"]
});

