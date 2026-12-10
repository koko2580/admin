# Security Specification — Turbo X Game Space Realtime Control

## 1. Data Invariants
- Only a verified administrator (`request.auth.token.email_verified == true` and either the bootstrapped owner email `tzmy72692@gmail.com` or an existing `/admins/{uid}` record) can write to `/siteConfig/live` or `/releaseHistory/{releaseId}`.
- `/siteConfig` only permits single-document `get` for `configId == 'live'`; collection `list` is strictly denied (`false`).
- Download URLs (`downloadUrl`, `mirrorUrl`) must be empty (`""`) or strictly match `^https://[^\s]+$` (preventing `javascript:` or `data:` XSS injection links).
- Timestamps (`updatedAt`, `createdAt`) must equal `request.time`, and `updatedBy` / `authorId` must equal `request.auth.uid`.
- `/admins/{adminId}` is immutable from client SDKs (`allow write: if false`).

## 2. Adversarial "Dirty Dozen" Payloads (Expected: PERMISSION_DENIED)
1. Unauthenticated write to `/siteConfig/live`.
2. Signed-in non-admin user updating `downloadUrl` on `/siteConfig/live`.
3. Admin email match with `email_verified == false` (spoofed unverified email).
4. Shadow field injection (`isAdmin: true` or `extraField: 1`) on `/siteConfig/live`.
5. `javascript:alert(1)` injected into `downloadUrl` or `mirrorUrl`.
6. Client-forged `updatedAt` timestamp not equal to `request.time`.
7. Spoofed `updatedBy` UID not equal to `request.auth.uid`.
8. Oversized `heroHeadlineEn` (> 160 chars) or `downloadUrl` (> 500 chars) DoS payload.
9. Collection `list` query on `/siteConfig`.
10. Unauthenticated `list` of unpublished (`isPublished: false`) documents in `/releaseHistory`.
11. ID poisoning on `/releaseHistory/{id}` with invalid characters (`../hack` or > 128 chars).
12. Self-escalation write to `/admins/{uid}`.
