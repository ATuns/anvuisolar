/**
 * Phase 0 Security Test Specification for AN VUI SOLAR Firestore Rules.
 * Verifies all "Dirty Dozen" adversarial payloads return PERMISSION_DENIED.
 *
 * Run against Firebase Emulator Suite when testing locally:
 *   firebase emulators:exec --only firestore "npx tsx firestore.rules.test.ts"
 */

export interface DirtyDozenTestCase {
  id: number;
  name: string;
  actor: 'unauthenticated' | 'nonAdminUser' | 'unverifiedAdminSpoof' | 'admin';
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  path: string;
  payload?: Record<string, unknown>;
  expected: 'PERMISSION_DENIED';
  enforcedByRule: string;
}

export const DIRTY_DOZEN_PAYLOADS: DirtyDozenTestCase[] = [
  {
    id: 1,
    name: 'Unauthenticated CMS product creation',
    actor: 'unauthenticated',
    operation: 'create',
    path: '/products/fake-prod',
    payload: { id: 'fake-prod', name: 'Hacked Inverter', sku: 'HACK-1' },
    expected: 'PERMISSION_DENIED',
    enforcedByRule: 'products allow create requires isAdmin()',
  },
  {
    id: 2,
    name: 'Email spoofing attack with email_verified = false',
    actor: 'unverifiedAdminSpoof',
    operation: 'update',
    path: '/siteContact/main',
    payload: { zaloPhone: '0999999999' },
    expected: 'PERMISSION_DENIED',
    enforcedByRule: 'isBootstrappedAdmin() mandates request.auth.token.email_verified == true',
  },
  {
    id: 3,
    name: 'Self-promotion RBAC privilege escalation on /admins',
    actor: 'nonAdminUser',
    operation: 'create',
    path: '/admins/attacker-uid',
    payload: { uid: 'attacker-uid', email: 'attacker@example.com', role: 'admin' },
    expected: 'PERMISSION_DENIED',
    enforcedByRule: 'admins allow create requires isBootstrappedAdmin()',
  },
  {
    id: 4,
    name: 'PII scraping via list on /leads by non-admin',
    actor: 'nonAdminUser',
    operation: 'list',
    path: '/leads',
    expected: 'PERMISSION_DENIED',
    enforcedByRule: 'leads allow list requires isBootstrappedAdmin()',
  },
  {
    id: 5,
    name: 'PII blanket read via get on /leads/{leadId} by non-admin',
    actor: 'nonAdminUser',
    operation: 'get',
    path: '/leads/lead-001',
    expected: 'PERMISSION_DENIED',
    enforcedByRule: 'leads allow get requires isAdmin()',
  },
  {
    id: 6,
    name: 'Shadow/ghost field injection on public lead create',
    actor: 'unauthenticated',
    operation: 'create',
    path: '/leads/lead-ghost-1',
    payload: {
      id: 'lead-ghost-1',
      source: 'quote',
      status: 'new',
      customerName: 'Nguyen Van A',
      phone: '0908123456',
      city: 'HCM',
      roofType: 'Mai ton',
      title: 'Quote',
      subtitle: '',
      monthlyBillVnd: 2000000,
      requiredKwp: 5,
      installedKwp: 6,
      estimatedPriceVnd: 85000000,
      recommendedEquipment: 'Hybrid 5kW',
      message: '',
      adminNote: '',
      isApproved: true, // Ghost shadow field
    },
    expected: 'PERMISSION_DENIED',
    enforcedByRule: 'isValidLead() enforces data.keys().hasOnly([...])',
  },
  {
    id: 7,
    name: 'Lead status or adminNote tampering on public create',
    actor: 'unauthenticated',
    operation: 'create',
    path: '/leads/lead-tamper-1',
    payload: {
      id: 'lead-tamper-1',
      source: 'quote',
      status: 'closed',
      customerName: 'Nguyen Van B',
      phone: '0908123456',
      city: 'HCM',
      roofType: '',
      title: 'Quote',
      subtitle: '',
      monthlyBillVnd: 0,
      requiredKwp: 0,
      installedKwp: 0,
      estimatedPriceVnd: 0,
      recommendedEquipment: '',
      message: '',
      adminNote: 'Injected admin note',
    },
    expected: 'PERMISSION_DENIED',
    enforcedByRule: "leads allow create requires incoming().status == 'new' && incoming().adminNote == ''",
  },
  {
    id: 8,
    name: 'Forged client timestamp on create (createdAt != request.time)',
    actor: 'unauthenticated',
    operation: 'create',
    path: '/leads/lead-time-1',
    payload: {
      id: 'lead-time-1',
      source: 'contact',
      status: 'new',
      customerName: 'Test Time',
      phone: '0908123456',
      createdAt: '2020-01-01T00:00:00Z',
      updatedAt: '2020-01-01T00:00:00Z',
    },
    expected: 'PERMISSION_DENIED',
    enforcedByRule: 'createdAt == request.time && updatedAt == request.time',
  },
  {
    id: 9,
    name: 'Immutable createdAt mutation on update',
    actor: 'admin',
    operation: 'update',
    path: '/products/prod-1',
    payload: { createdAt: 'request.time' },
    expected: 'PERMISSION_DENIED',
    enforcedByRule: 'incoming().createdAt == existing().createdAt and affectedKeys().hasOnly(...) excludes createdAt',
  },
  {
    id: 10,
    name: 'Path ID poisoning (> 128 chars or invalid characters)',
    actor: 'unauthenticated',
    operation: 'create',
    path: `/leads/${'a'.repeat(150)}`,
    payload: { id: 'a'.repeat(150) },
    expected: 'PERMISSION_DENIED',
    enforcedByRule: 'isValidId(leadId) rejects ids > 128 chars or non-[a-zA-Z0-9_-]',
  },
  {
    id: 11,
    name: 'Denial-of-Wallet oversized images array (> 12 items) or description (> 1500 chars)',
    actor: 'admin',
    operation: 'create',
    path: '/products/prod-oversized',
    payload: {
      id: 'prod-oversized',
      images: Array.from({ length: 15 }, (_, i) => `https://example.com/${i}.jpg`),
      description: 'x'.repeat(2000),
    },
    expected: 'PERMISSION_DENIED',
    enforcedByRule: 'isValidProduct() enforces images.size() <= 12 and description.size() <= 1500',
  },
  {
    id: 12,
    name: 'Orphaned product referencing non-existent category',
    actor: 'admin',
    operation: 'create',
    path: '/products/prod-orphan',
    payload: {
      id: 'prod-orphan',
      category: 'non-existent-category',
    },
    expected: 'PERMISSION_DENIED',
    enforcedByRule: 'products allow create checks existsAfter(/databases/$(database)/documents/categories/$(incoming().category))',
  },
];
