# Security Specification — Custom-Claim Admin Authorization

## 1. Data Invariants
1. **Server-Side Allowlist & Custom Claim**: Administrator eligibility is evaluated exclusively on the server against the `ADMIN_EMAILS` environment variable with a verified Google ID token (`email_verified === true`). The server grants `{ admin: true }` custom claims on Firebase Auth; zero administrator emails appear in client code, Firestore/Storage rules, error messages, or API responses.
2. **Opaque Denials**: Any non-authorized account receives `"Access denied"` with HTTP `403` and no email echo or account hint.
3. **Public Read-Only Boundary**: Unauthenticated visitors and standard Google users can read public website collections (`gallery_photos`, `gallery_hidden`, `site_articles`, `site_faqs`) and submit or look up their own consultation status via server API endpoints, but cannot read `consultations`, `rate_limits`, or `admin_logs`, nor perform any database/storage writes.
4. **Identity & Temporal Integrity**: Client-facing Firestore rules require `request.auth.token.email_verified == true && request.auth.token.admin == true`, strict allowlisted keys (`hasOnly`), field length caps, valid ID regex `^[a-zA-Z0-9_\-]+$`, `authorUid == request.auth.uid`, and server timestamp (`request.time`).
5. **Immutable Audit Trail & Private Consultations**: `admin_logs` is append-only (`allow update, delete: if false`). `consultations` and `rate_limits` are completely locked against direct client SDK reads and writes (`allow read, write: if false`).

## 2. Adversarial Payloads
1. **Unauthenticated Gallery Upload**: `create /gallery_photos/p1` with `auth: null` -> `PERMISSION_DENIED`.
2. **Non-Admin Google Account Upload**: `create /gallery_photos/p2` with `email: "visitor@example.com", email_verified: true, admin: false` -> `PERMISSION_DENIED`.
3. **Forged / Missing Custom Claim**: `create /gallery_photos/p3` with `email_verified: true` and omitted `admin` claim -> `PERMISSION_DENIED`.
4. **Unverified Admin Claim**: `create /gallery_photos/p4` with `admin: true, email_verified: false` -> `PERMISSION_DENIED`.
5. **Public Visitor Edit Title/Caption**: `update /gallery_photos/p1` changing `title` with `auth: null` or non-admin user -> `PERMISSION_DENIED`.
6. **Public Visitor Delete Photo**: `delete /gallery_photos/p1` with `auth: null` or non-admin user -> `PERMISSION_DENIED`.
7. **Shadow / Ghost Field Injection**: Admin creating `/gallery_photos/p5` with extra key `authorEmail` -> `PERMISSION_DENIED`.
8. **Spoofed Author UID**: Admin creating `/gallery_photos/p6` with `authorUid: "someone-else"` -> `PERMISSION_DENIED`.
9. **Client-Forged Timestamp**: Admin creating `/gallery_photos/p7` with custom past `serverUpdatedAt != request.time` -> `PERMISSION_DENIED`.
10. **Path / Length Poisoning**: Admin creating `/gallery_photos/../../../etc` or `title.size() > 120` -> `PERMISSION_DENIED`.
11. **Direct Consultation Read/Write**: Any client (even admin) querying `/consultations/{id}` via client SDK -> `PERMISSION_DENIED`.
12. **Audit Log Tampering**: Even an authorized admin attempting `update` or `delete` on `/admin_logs/{logId}` -> `PERMISSION_DENIED`.
