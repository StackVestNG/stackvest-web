/**
 * Every open role's address, /careers/<slug>. Kept separate from the roles
 * so the proxy can check addresses without loading the job descriptions.
 * roles.ts checks this list matches the roles.
 */
export const ROLE_SLUGS: readonly string[] = [
  "backend-engineer",
  "mobile-engineer",
  "product-designer",
  "compliance-analyst",
  "customer-support-specialist",
  "content-marketer",
];
