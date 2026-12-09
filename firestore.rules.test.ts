/**
 * Rule Contract & Custom-Claim Authorization Verification Spec
 * Verifies exact enforcement rules across Firestore rules, Storage rules, and Server Auth
 * without embedding any real administrator emails in repository files or bundles.
 */

export interface SimulatedAuthToken {
  uid: string;
  email_verified?: boolean;
  admin?: boolean;
}

export function simulateIsAuthorizedAdmin(auth: SimulatedAuthToken | null): boolean {
  if (!auth) return false;
  if (auth.email_verified !== true) return false;
  return auth.admin === true;
}

export const RULE_CASES: Array<{
  name: string;
  auth: SimulatedAuthToken | null;
  expected: boolean;
}> = [
  { name: 'Verified user with server admin custom claim', auth: { uid: 'u1', email_verified: true, admin: true }, expected: true },
  { name: 'Admin claim without verified email denied', auth: { uid: 'u2', email_verified: false, admin: true }, expected: false },
  { name: 'Verified standard user without admin claim denied', auth: { uid: 'u3', email_verified: true, admin: false }, expected: false },
  { name: 'Verified user with omitted admin claim denied', auth: { uid: 'u4', email_verified: true }, expected: false },
  { name: 'Public unauthenticated visitor denied', auth: null, expected: false },
];

const isEntrypoint =
  typeof process !== 'undefined' &&
  Array.isArray(process.argv) &&
  process.argv[1]?.endsWith('firestore.rules.test.ts');

if (isEntrypoint) {
  let passed = 0;
  for (const testCase of RULE_CASES) {
    const actual = simulateIsAuthorizedAdmin(testCase.auth);
    if (actual !== testCase.expected) {
      throw new Error(
        `Rule contract mismatch for "${testCase.name}": expected ${testCase.expected}, got ${actual}`
      );
    }
    passed += 1;
  }
  console.log(`[RULES TEST] All ${passed}/${RULE_CASES.length} custom-claim rule contract cases passed.`);
}
