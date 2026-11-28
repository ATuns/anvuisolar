# AN VUI SOLAR — Firestore Security Specification (Phase 0 TDD)

## 1. Data Invariants
1. **Admin Authority & Email Verification**: Only verified Google accounts (`request.auth != null && request.auth.token.email_verified == true`) matching the bootstrapped owner email (`cbenergyvn@gmail.com`) or explicitly registered in `/admins/{uid}` may write to CMS collections (`categories`, `products`, `packages`, `pumps`, `projects`, `blogs`, `siteContact`, `catalogMeta`) or read/update/delete `/leads/{leadId}`.
2. **PII Isolation (`/leads`)**: Customer quote, contact, and order submissions contain phone numbers, names, and addresses. Non-admin clients may ONLY `create` a new lead with `status == 'new'` and `adminNote == ''`. Non-admin clients MUST NEVER `get`, `list`, `update`, or `delete` any document in `/leads`.
3. **Referential Integrity (`/products`)**: On `create`, a product's `category` must reference an existing category document (`/categories/{category}`) unless created atomically in the same batch (`existsAfter`).
4. **Strict Schema & Size Boundaries**: Every string field enforces a `maxLength` bound; every array enforces a `.size() <= MAX` cap and validates element types; unknown "shadow/ghost" fields are rejected on both `create` (`hasAll` + `hasOnly`) and `update` (`affectedKeys().hasOnly(...)`).
5. **Path ID Hardening**: All single-document operations (`get`, `create`, `update`, `delete`) validate path IDs with `isValidId(id)` (`^[a-zA-Z0-9_\-]+$`, length ≤ 128), and `incoming().id == documentId` where `id` is stored in the payload.
6. **Temporal Integrity & Immutability**: `createdAt` must equal `request.time` on `create` and must remain immutable (`incoming().createdAt == existing().createdAt`) on `update`; `updatedAt` must equal `request.time` on both `create` and `update`.
7. **Terminal State Locking (`/leads`)**: Once a lead reaches `status == 'closed'`, non-admin transitions are impossible and only verified admins may update or correct it.
8. **RBAC Anti-Escalation (`/admins`)**: Regular users can NEVER write to `/admins/{uid}` to promote themselves. Only the bootstrapped owner (`cbenergyvn@gmail.com`, `email_verified == true`) may create/update/delete `/admins/{uid}`.

## 2. The "Dirty Dozen" Attack Payloads (Must Return `PERMISSION_DENIED`)
1. **Unauthenticated CMS Write**: Unauthenticated client attempts `create` on `/products/fake-prod`.
2. **Unverified Admin Email Spoof**: Authenticated client with `email: 'cbenergyvn@gmail.com'` and `email_verified: false` attempts `update` on `/siteContact/main`.
3. **Self-Promotion RBAC Attack**: Authenticated non-admin user attempts `create` on `/admins/{theirUid}` with `{ role: 'admin' }`.
4. **Lead PII Scraping (List)**: Authenticated non-admin user attempts `list` on `/leads`.
5. **Lead PII Read (Get)**: Authenticated non-admin user attempts `get` on `/leads/lead-1`.
6. **Shadow / Ghost Field Injection on Lead Create**: Public visitor submits a lead with extra ghost field `isApproved: true`.
7. **Lead Status Tampering on Create**: Public visitor creates a lead with `status: 'closed'` or non-empty `adminNote: 'Discount 90%'`.
8. **Forged Client Timestamp**: Admin or public visitor submits `createdAt` set to a past timestamp instead of `request.time`.
9. **Immutable `createdAt` Tampering on Update**: Admin updates `/products/prod-1` while mutating `createdAt`.
10. **ID Poisoning Attack**: Client attempts `create` on `/leads/../../../etc/passwd` or a 200-char junk ID.
11. **Denial-of-Wallet Oversized String / Array**: Admin attempts to write a `Product` with `images` array of 15 URLs (> 12) or `description` > 1500 chars.
12. **Orphaned Product Creation**: Admin creates a product pointing to non-existent `category: 'ghost-cat'` when `/categories/ghost-cat` does not exist.
