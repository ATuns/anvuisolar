import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import express, { type Express, type NextFunction, type Request, type Response } from 'express';
import {
  PRODUCT_CATEGORY_TREE,
  SOLAX_PRODUCTS,
  TURNKEY_PACKAGES,
  type CategoryMenuBranch,
  type SolarProduct,
  type TurnkeyPackage,
} from '../src/data/solarData.ts';
import {
  BLOG_POSTS,
  COMPLETED_PROJECTS,
  DEFAULT_CONTACT_INFO,
  SOLAR_PUMP_SYSTEMS,
  type BlogPost,
  type ContactInfo,
  type LeadSource,
  type LeadStatus,
  type LeadSubmission,
  type ProjectCase,
  type SolarPumpSystem,
} from '../src/data/pagesData.ts';
import { normalizeImageUrl } from '../src/utils/imageUrl.ts';

export interface CmsData {
  categories: CategoryMenuBranch[];
  products: SolarProduct[];
  packages: TurnkeyPackage[];
  pumps: SolarPumpSystem[];
  projects: ProjectCase[];
  blogs: BlogPost[];
  contactInfo: ContactInfo;
}

interface StoredAdminCredential {
  username: string;
  salt: string;
  passwordHash: string;
  claimedAt: string;
}

type CmsCollectionKey = 'categories' | 'products' | 'packages' | 'pumps' | 'projects' | 'blogs';

const VALID_COLLECTIONS = new Set<CmsCollectionKey>([
  'categories',
  'products',
  'packages',
  'pumps',
  'projects',
  'blogs',
]);

const IS_VERCEL = Boolean(process.env.VERCEL);
const DATA_DIR = IS_VERCEL
  ? path.join('/tmp', 'anvui-solar-data')
  : path.resolve(process.cwd(), '.data');
const CMS_FILE = path.resolve(DATA_DIR, 'cms-store.json');
const ADMIN_CRED_FILE = path.resolve(DATA_DIR, 'admin-auth.json');
const LEADS_FILE = path.resolve(DATA_DIR, 'leads-store.json');

const KV_URL = (process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || '').replace(/\/+$/, '');
const KV_TOKEN = (process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || '').trim();
const HAS_REMOTE_KV = Boolean(KV_URL && KV_TOKEN);

const KV_CMS_KEY = 'anvui_solar:cms_v1';
const KV_LEADS_KEY = 'anvui_solar:leads_v1';
const KV_ADMIN_KEY = 'anvui_solar:admin_cred_v1';

function resolveSessionSecret(): string {
  const configured = process.env.SESSION_SECRET?.trim();
  if (configured && configured.length >= 16) {
    return configured;
  }
  if (IS_VERCEL) {
    const seed = [
      process.env.ADMIN_PASSWORD || '',
      KV_TOKEN || '',
      process.env.VERCEL_PROJECT_ID || '',
      process.env.VERCEL_ORG_ID || '',
      'an-vui-solar-session-v1',
    ].join('|');
    return crypto.createHash('sha256').update(seed).digest('hex');
  }
  return crypto.randomBytes(32).toString('hex');
}

const SESSION_SECRET = resolveSessionSecret();
const SESSION_TTL_MS = 1000 * 60 * 60 * 12; // 12 hours
const revokedTokens = new Set<string>();
const leadRateWindow = new Map<string, number[]>();

// ============================================================================
// Optional Remote KV Helper (Upstash Redis / Vercel KV REST API via fetch)
// ============================================================================
async function kvGetJson<T>(key: string): Promise<T | null> {
  if (!HAS_REMOTE_KV) return null;
  try {
    const res = await fetch(`${KV_URL}/get/${encodeURIComponent(key)}`, {
      headers: { Authorization: `Bearer ${KV_TOKEN}` },
      cache: 'no-store',
    });
    if (!res.ok) return null;
    const payload = (await res.json()) as { result?: unknown };
    if (payload.result === null || payload.result === undefined) return null;
    if (typeof payload.result === 'string') {
      return JSON.parse(payload.result) as T;
    }
    return payload.result as T;
  } catch {
    return null;
  }
}

async function kvSetJson(key: string, value: unknown): Promise<boolean> {
  if (!HAS_REMOTE_KV) return false;
  try {
    const res = await fetch(KV_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${KV_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(['SET', key, JSON.stringify(value)]),
    });
    return res.ok;
  } catch {
    return false;
  }
}

function ensureDataDir(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function getDefaultCmsData(): CmsData {
  return {
    categories: structuredClone(PRODUCT_CATEGORY_TREE),
    products: structuredClone(SOLAX_PRODUCTS),
    packages: structuredClone(TURNKEY_PACKAGES),
    pumps: structuredClone(SOLAR_PUMP_SYSTEMS),
    projects: structuredClone(COMPLETED_PROJECTS),
    blogs: structuredClone(BLOG_POSTS),
    contactInfo: structuredClone(DEFAULT_CONTACT_INFO),
  };
}

function hydrateCmsData(parsed: Partial<CmsData> | null | undefined): CmsData {
  const defaults = getDefaultCmsData();
  if (!parsed || typeof parsed !== 'object') return defaults;

  const rawContact =
    parsed.contactInfo && typeof parsed.contactInfo === 'object'
      ? (parsed.contactInfo as Partial<ContactInfo>)
      : {};

  const defaultProductsById = new Map(defaults.products.map((prod) => [prod.id, prod]));
  const mergedProducts = Array.isArray(parsed.products)
    ? parsed.products.map((prod) => {
        const def = defaultProductsById.get(prod.id);
        if (!def) return prod;
        const hasDefaultImages = Array.isArray(def.images) && def.images.length > 0;
        const curImages = Array.isArray(prod.images) ? prod.images : [];

        const isGenericPlaceholder =
          typeof prod.image === 'string' && prod.image.startsWith('/src/assets/images/product_');
        const hasRealDefaultImage =
          typeof def.image === 'string' && /^https?:\/\//i.test(def.image);

        // If persisted item has no primary image or still uses a generic local placeholder, backfill from default catalog
        if ((!prod.image && def.image) || (isGenericPlaceholder && hasRealDefaultImage)) {
          return {
            ...prod,
            image: def.image,
            images: hasDefaultImages ? def.images : prod.images,
          };
        }

        // If persisted item still uses the same primary image and lacks the full gallery, backfill gallery
        if (
          hasDefaultImages &&
          prod.image === def.image &&
          curImages.length < (def.images?.length ?? 0)
        ) {
          return {
            ...prod,
            images: def.images,
          };
        }

        return prod;
      })
    : defaults.products;

  return {
    categories:
      Array.isArray(parsed.categories) && parsed.categories.length > 0
        ? parsed.categories
        : defaults.categories,
    products: mergedProducts,
    packages: Array.isArray(parsed.packages) ? parsed.packages : defaults.packages,
    pumps: Array.isArray(parsed.pumps) ? parsed.pumps : defaults.pumps,
    projects: Array.isArray(parsed.projects) ? parsed.projects : defaults.projects,
    blogs: Array.isArray(parsed.blogs) ? parsed.blogs : defaults.blogs,
    contactInfo: {
      hotline:
        typeof rawContact.hotline === 'string' && rawContact.hotline.trim()
          ? rawContact.hotline
          : defaults.contactInfo.hotline,
      workingHours:
        typeof rawContact.workingHours === 'string' && rawContact.workingHours.trim()
          ? rawContact.workingHours
          : defaults.contactInfo.workingHours,
      zaloPhone:
        typeof rawContact.zaloPhone === 'string' && rawContact.zaloPhone.trim()
          ? rawContact.zaloPhone
          : defaults.contactInfo.zaloPhone,
      zaloButtonLabel:
        typeof rawContact.zaloButtonLabel === 'string' && rawContact.zaloButtonLabel.trim()
          ? rawContact.zaloButtonLabel
          : defaults.contactInfo.zaloButtonLabel,
      email:
        typeof rawContact.email === 'string' && rawContact.email.trim()
          ? rawContact.email
          : defaults.contactInfo.email,
      addressMain:
        typeof rawContact.addressMain === 'string' && rawContact.addressMain.trim()
          ? rawContact.addressMain
          : defaults.contactInfo.addressMain,
      addressBranch:
        typeof rawContact.addressBranch === 'string'
          ? rawContact.addressBranch
          : defaults.contactInfo.addressBranch,
      footerAddress:
        typeof rawContact.footerAddress === 'string' && rawContact.footerAddress.trim()
          ? rawContact.footerAddress
          : defaults.contactInfo.footerAddress,
    },
  };
}

async function readCmsData(): Promise<CmsData> {
  if (HAS_REMOTE_KV) {
    const remote = await kvGetJson<Partial<CmsData>>(KV_CMS_KEY);
    if (remote) return hydrateCmsData(remote);
  }
  try {
    ensureDataDir();
    if (!fs.existsSync(CMS_FILE)) {
      const initial = getDefaultCmsData();
      fs.writeFileSync(CMS_FILE, JSON.stringify(initial, null, 2), 'utf8');
      return initial;
    }
    const raw = fs.readFileSync(CMS_FILE, 'utf8');
    return hydrateCmsData(JSON.parse(raw) as Partial<CmsData>);
  } catch {
    return getDefaultCmsData();
  }
}

async function writeCmsData(data: CmsData): Promise<void> {
  if (HAS_REMOTE_KV) {
    const ok = await kvSetJson(KV_CMS_KEY, data);
    if (!ok) {
      throw new Error('Không thể ghi dữ liệu lên Upstash Redis. Vui lòng kiểm tra biến môi trường Storage trên Vercel.');
    }
  }
  try {
    ensureDataDir();
    fs.writeFileSync(CMS_FILE, JSON.stringify(data, null, 2), 'utf8');
  } catch {
    if (!HAS_REMOTE_KV) {
      throw new Error('Không thể lưu dữ liệu trên máy chủ.');
    }
  }
}

async function readLeads(): Promise<LeadSubmission[]> {
  if (HAS_REMOTE_KV) {
    const remote = await kvGetJson<LeadSubmission[]>(KV_LEADS_KEY);
    if (Array.isArray(remote)) return remote;
  }
  try {
    ensureDataDir();
    if (!fs.existsSync(LEADS_FILE)) return [];
    const parsed = JSON.parse(fs.readFileSync(LEADS_FILE, 'utf8'));
    return Array.isArray(parsed) ? (parsed as LeadSubmission[]) : [];
  } catch {
    return [];
  }
}

async function writeLeads(leads: LeadSubmission[]): Promise<void> {
  const trimmed = leads.slice(0, 500);
  if (HAS_REMOTE_KV) {
    const ok = await kvSetJson(KV_LEADS_KEY, trimmed);
    if (!ok) {
      throw new Error('Không thể lưu danh sách báo giá lên Upstash Redis.');
    }
  }
  try {
    ensureDataDir();
    fs.writeFileSync(LEADS_FILE, JSON.stringify(trimmed, null, 2), 'utf8');
  } catch {
    if (!HAS_REMOTE_KV) {
      throw new Error('Không thể lưu danh sách báo giá trên máy chủ.');
    }
  }
}

async function readStoredAdminCred(): Promise<StoredAdminCredential | null> {
  if (HAS_REMOTE_KV) {
    const remote = await kvGetJson<Partial<StoredAdminCredential>>(KV_ADMIN_KEY);
    if (
      remote &&
      typeof remote.username === 'string' &&
      typeof remote.salt === 'string' &&
      typeof remote.passwordHash === 'string'
    ) {
      return remote as StoredAdminCredential;
    }
  }
  try {
    ensureDataDir();
    if (!fs.existsSync(ADMIN_CRED_FILE)) return null;
    const parsed = JSON.parse(fs.readFileSync(ADMIN_CRED_FILE, 'utf8')) as Partial<StoredAdminCredential>;
    if (
      typeof parsed.username === 'string' &&
      typeof parsed.salt === 'string' &&
      typeof parsed.passwordHash === 'string'
    ) {
      return parsed as StoredAdminCredential;
    }
    return null;
  } catch {
    return null;
  }
}

function hashPasswordScrypt(password: string, salt: string): string {
  return crypto.scryptSync(password, salt, 64).toString('hex');
}

function timingSafeCompareStrings(a: string, b: string): boolean {
  const hashA = crypto.createHash('sha256').update(a).digest();
  const hashB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

function getEnvAdminCredentials(): { username: string; password: string } | null {
  const envPass = process.env.ADMIN_PASSWORD?.trim();
  if (!envPass) return null;
  const envUser = process.env.ADMIN_USERNAME?.trim() || 'Admin';
  return { username: envUser, password: envPass };
}

async function isAdminConfigured(): Promise<{
  configured: boolean;
  source: 'env' | 'claimed' | 'unconfigured';
  defaultUsername: string;
}> {
  const envCred = getEnvAdminCredentials();
  if (envCred) {
    return { configured: true, source: 'env', defaultUsername: envCred.username };
  }
  const stored = await readStoredAdminCred();
  if (stored) {
    return { configured: true, source: 'claimed', defaultUsername: stored.username };
  }
  return {
    configured: false,
    source: 'unconfigured',
    defaultUsername: process.env.ADMIN_USERNAME?.trim() || 'Admin',
  };
}

async function verifyAdminLogin(username: string, password: string): Promise<boolean> {
  const cleanUser = username.trim();
  const envCred = getEnvAdminCredentials();
  if (envCred) {
    return (
      timingSafeCompareStrings(cleanUser, envCred.username) &&
      timingSafeCompareStrings(password, envCred.password)
    );
  }
  const stored = await readStoredAdminCred();
  if (!stored) return false;
  const candidateHash = hashPasswordScrypt(password, stored.salt);
  return (
    timingSafeCompareStrings(cleanUser, stored.username) &&
    timingSafeCompareStrings(candidateHash, stored.passwordHash)
  );
}

function issueSessionToken(username: string): string {
  const payload = {
    sub: username,
    iat: Date.now(),
    exp: Date.now() + SESSION_TTL_MS,
    jti: crypto.randomBytes(12).toString('hex'),
  };
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const signature = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(encoded)
    .digest('base64url');
  return `${encoded}.${signature}`;
}

function verifySessionToken(token: string): { sub: string; exp: number } | null {
  if (!token || revokedTokens.has(token)) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encoded, providedSig] = parts;
  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(encoded)
    .digest('base64url');
  if (!timingSafeCompareStrings(providedSig, expectedSig)) return null;

  try {
    const payload = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as {
      sub?: string;
      exp?: number;
    };
    if (typeof payload.sub !== 'string' || typeof payload.exp !== 'number') return null;
    if (Date.now() > payload.exp) return null;
    return { sub: payload.sub, exp: payload.exp };
  } catch {
    return null;
  }
}

function extractBearerToken(req: Request): string | null {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) return null;
  return authHeader.slice(7).trim();
}

function requireAdminAuth(req: Request, res: Response, next: NextFunction): void {
  const token = extractBearerToken(req);
  if (!token || !verifySessionToken(token)) {
    res.status(401).json({ error: 'Phiên đăng nhập quản trị không hợp lệ hoặc đã hết hạn.' });
    return;
  }
  next();
}

function sanitizeSafeUrl(raw: unknown): string | undefined {
  if (typeof raw !== 'string') return undefined;
  const trimmed = raw.trim();
  if (!trimmed) return undefined;
  if (trimmed.startsWith('/src/assets/images/') && !trimmed.includes('..')) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return normalizeImageUrl(parsed.toString());
    }
  } catch {
    return undefined;
  }
  return undefined;
}

function sanitizeString(raw: unknown, maxLen = 500, fallback = ''): string {
  if (typeof raw !== 'string') return fallback;
  return raw.trim().slice(0, maxLen);
}

function sanitizeNumber(raw: unknown, fallback = 0): number {
  const num = Number(raw);
  if (!Number.isFinite(num) || num < 0) return fallback;
  return num;
}

function sanitizeStringList(raw: unknown, maxItems = 12, maxLen = 240): string[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((item) => sanitizeString(item, maxLen))
    .filter(Boolean)
    .slice(0, maxItems);
}

function slugifyId(input: string, fallbackPrefix: string): string {
  const slug = input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 60);
  return slug || `${fallbackPrefix}-${Date.now()}`;
}

function sanitizeCmsItem(
  collection: CmsCollectionKey,
  raw: Record<string, unknown>,
  existingData: CmsData,
  idOverride?: string
): unknown {
  const id = idOverride || sanitizeString(raw.id, 80) || `${collection}-${Date.now()}`;

  switch (collection) {
    case 'categories': {
      const label = sanitizeString(raw.label, 80);
      if (!label) throw new Error('Tên loại sản phẩm không được để trống.');
      const catId = idOverride || slugifyId(sanitizeString(raw.id, 60) || label, 'loai');
      if (catId === 'all') throw new Error('Mã loại sản phẩm không được đặt là "all".');
      const brands = Array.from(new Set(sanitizeStringList(raw.brands, 30, 60)));
      const branch: CategoryMenuBranch = {
        id: catId,
        label,
        description: sanitizeString(raw.description, 200),
        brands,
      };
      return branch;
    }

    case 'products': {
      const requestedCategory = sanitizeString(raw.category, 80);
      const matchedCategory =
        existingData.categories.find((c) => c.id === requestedCategory) ||
        existingData.categories[0] || { id: 'inverter', label: 'Inverter' };
      const category = matchedCategory.id;
      const categoryLabel = matchedCategory.label;
      const rawVariants = Array.isArray(raw.variants) ? raw.variants : [];
      const variants = rawVariants
        .map((v, idx) => {
          const obj = (v && typeof v === 'object' ? v : {}) as Record<string, unknown>;
          return {
            id: sanitizeString(obj.id, 60) || `${id}-v${idx + 1}`,
            label: sanitizeString(obj.label, 80) || 'Tiêu chuẩn',
            priceVnd: Math.round(sanitizeNumber(obj.priceVnd, 0)),
            specHighlight: sanitizeString(obj.specHighlight, 140),
          };
        })
        .slice(0, 8);
      const safeVariants =
        variants.length > 0
          ? variants
          : [{ id: `${id}-v1`, label: 'Tiêu chuẩn', priceVnd: 0, specHighlight: '' }];

      const rawSpecs = Array.isArray(raw.specs) ? raw.specs : [];
      const specs = rawSpecs
        .map((s) => {
          const obj = (s && typeof s === 'object' ? s : {}) as Record<string, unknown>;
          return {
            label: sanitizeString(obj.label, 80),
            value: sanitizeString(obj.value, 140),
          };
        })
        .filter((s) => s.label && s.value)
        .slice(0, 12);

      const allowedIllustrations = new Set(['smart-meter', 'ac-dc-box', 'mounting-rail']);
      const customIllustration = allowedIllustrations.has(String(raw.customIllustration))
        ? (String(raw.customIllustration) as SolarProduct['customIllustration'])
        : undefined;

      const rawImageList = Array.isArray(raw.images) ? raw.images : [];
      const sanitizedImages: string[] = [];
      const primaryFromField = sanitizeSafeUrl(raw.image);

      for (const entry of rawImageList) {
        const cleanUrl = sanitizeSafeUrl(entry);
        if (cleanUrl && !sanitizedImages.includes(cleanUrl)) {
          sanitizedImages.push(cleanUrl);
        }
        if (sanitizedImages.length >= 12) break;
      }

      if (primaryFromField && !sanitizedImages.includes(primaryFromField)) {
        sanitizedImages.unshift(primaryFromField);
      }

      const primaryImage = sanitizedImages[0] || primaryFromField;

      const product: SolarProduct = {
        id,
        sku: sanitizeString(raw.sku, 40) || `AVS-${Date.now().toString().slice(-5)}`,
        name: sanitizeString(raw.name, 160),
        brand: sanitizeString(raw.brand, 60) || 'SolaX',
        category,
        categoryLabel,
        shortDesc: sanitizeString(raw.shortDesc, 320),
        description: sanitizeString(raw.description, 1500),
        image: primaryImage,
        images: sanitizedImages.length > 0 ? sanitizedImages : undefined,
        customIllustration,
        warranty: sanitizeString(raw.warranty, 120) || 'Bảo hành chính hãng',
        availability: sanitizeString(raw.availability, 80) || 'Sẵn hàng tại kho',
        specs,
        variants: safeVariants,
      };
      if (!product.name) throw new Error('Tên sản phẩm không được để trống.');
      return product;
    }

    case 'packages': {
      const systemType = raw.systemType === 'no-storage' ? 'no-storage' : 'storage';
      const pkg: TurnkeyPackage = {
        id,
        name: sanitizeString(raw.name, 160),
        subtitle: sanitizeString(raw.subtitle, 200),
        capacityKwp: sanitizeNumber(raw.capacityKwp, 5),
        monthlyBillRange: sanitizeString(raw.monthlyBillRange, 120),
        systemType,
        systemTypeLabel:
          sanitizeString(raw.systemTypeLabel, 80) ||
          (systemType === 'storage' ? 'Có lưu trữ Hybrid' : 'Không lưu trữ'),
        priceVnd: Math.round(sanitizeNumber(raw.priceVnd, 0)),
        monthlyGenerationKwh: sanitizeString(raw.monthlyGenerationKwh, 100),
        inverterModel: sanitizeString(raw.inverterModel, 140),
        batterySpec: sanitizeString(raw.batterySpec, 140),
        panelSpec: sanitizeString(raw.panelSpec, 140),
        warranty: sanitizeString(raw.warranty, 140),
        highlights: sanitizeStringList(raw.highlights, 8, 220),
        featured: Boolean(raw.featured),
      };
      if (!pkg.name) throw new Error('Tên gói lắp đặt không được để trống.');
      return pkg;
    }

    case 'pumps': {
      const pump: SolarPumpSystem = {
        id,
        name: sanitizeString(raw.name, 160),
        powerHp: sanitizeString(raw.powerHp, 80),
        panelCapacity: sanitizeString(raw.panelCapacity, 100),
        dailyWaterFlow: sanitizeString(raw.dailyWaterFlow, 100),
        maxHead: sanitizeString(raw.maxHead, 100),
        inverterSpec: sanitizeString(raw.inverterSpec, 180),
        panelSpec: sanitizeString(raw.panelSpec, 180),
        priceVnd: Math.round(sanitizeNumber(raw.priceVnd, 0)),
        application: sanitizeString(raw.application, 260),
        highlights: sanitizeStringList(raw.highlights, 8, 220),
      };
      if (!pump.name) throw new Error('Tên hệ Solar Pump không được để trống.');
      return pump;
    }

    case 'projects': {
      const validProjCats = new Set(['residential', 'villa', 'commercial']);
      const category = validProjCats.has(String(raw.category))
        ? (String(raw.category) as ProjectCase['category'])
        : 'residential';
      const labels: Record<ProjectCase['category'], string> = {
        residential: 'Hộ gia đình',
        villa: 'Biệt thự',
        commercial: 'Kinh doanh & Nông nghiệp',
      };
      const proj: ProjectCase = {
        id,
        title: sanitizeString(raw.title, 180),
        category,
        categoryLabel: labels[category],
        location: sanitizeString(raw.location, 120),
        capacityKwp: sanitizeString(raw.capacityKwp, 60),
        equipment: sanitizeString(raw.equipment, 260),
        beforeBill: sanitizeString(raw.beforeBill, 80),
        afterBill: sanitizeString(raw.afterBill, 80),
        completedDate: sanitizeString(raw.completedDate, 60),
        image:
          sanitizeSafeUrl(raw.image) || '/src/assets/images/hero_solar_villa_1795829399195.jpg',
        summary: sanitizeString(raw.summary, 600),
      };
      if (!proj.title) throw new Error('Tên dự án không được để trống.');
      return proj;
    }

    case 'blogs': {
      const validBlogCats = new Set(['guide', 'solax', 'savings']);
      const category = validBlogCats.has(String(raw.category))
        ? (String(raw.category) as BlogPost['category'])
        : 'guide';
      const labels: Record<BlogPost['category'], string> = {
        guide: 'Kinh nghiệm lắp đặt',
        solax: 'Kỹ thuật SolaX',
        savings: 'Tối ưu tiền điện',
      };
      const rawSections = Array.isArray(raw.sections) ? raw.sections : [];
      const sections = rawSections
        .map((sec) => {
          const obj = (sec && typeof sec === 'object' ? sec : {}) as Record<string, unknown>;
          return {
            heading: sanitizeString(obj.heading, 180),
            content: sanitizeString(obj.content, 2000),
          };
        })
        .filter((s) => s.heading || s.content)
        .slice(0, 12);

      const title = sanitizeString(raw.title, 200);
      if (!title) throw new Error('Tiêu đề bài viết không được để trống.');

      const blog: BlogPost = {
        id,
        slug:
          sanitizeString(raw.slug, 140) ||
          title
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-|-$/g, ''),
        category,
        categoryLabel: labels[category],
        title,
        excerpt: sanitizeString(raw.excerpt, 400),
        publishedAt: sanitizeString(raw.publishedAt, 40) || new Date().toLocaleDateString('vi-VN'),
        readTime: sanitizeString(raw.readTime, 40) || '4 phút đọc',
        sections:
          sections.length > 0
            ? sections
            : [{ heading: 'Nội dung chính', content: sanitizeString(raw.excerpt, 1000) }],
      };
      return blog;
    }
  }
}

export function createApiApp(): Express {
  const app = express();
  app.use(express.json({ limit: '4mb' }));

  // Prevent browser or CDN edge caching of live API responses
  app.use('/api', (_req, res, next) => {
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('Expires', '0');
    next();
  });

  // ==========================================================================
  // Public CMS Read Endpoint
  // ==========================================================================
  app.get('/api/cms', async (_req, res) => {
    const data = await readCmsData();
    res.json(data);
  });

  // ==========================================================================
  // Admin Auth Endpoints (Server-Side Verification & First-Run Claim)
  // ==========================================================================
  app.get('/api/admin/status', async (req, res) => {
    const status = await isAdminConfigured();
    const token = extractBearerToken(req);
    const verified = token ? verifySessionToken(token) : null;
    res.json({
      configured: status.configured,
      source: status.source,
      defaultUsername: status.defaultUsername,
      authenticated: Boolean(verified),
      username: verified?.sub ?? null,
      storageMode: HAS_REMOTE_KV ? 'cloud-redis' : IS_VERCEL ? 'ephemeral-tmp' : 'local-disk',
    });
  });

  app.post('/api/admin/setup', async (req, res) => {
    const status = await isAdminConfigured();
    if (status.configured) {
      res.status(409).json({
        error: 'Tài khoản quản trị đã được thiết lập. Vui lòng đăng nhập bằng mật khẩu hiện có.',
      });
      return;
    }

    const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<string, unknown>;
    const username = sanitizeString(body.username, 60) || 'Admin';
    const password = typeof body.password === 'string' ? body.password : '';

    if (password.length < 6) {
      res.status(400).json({ error: 'Mật khẩu quản trị cần tối thiểu 6 ký tự.' });
      return;
    }

    const salt = crypto.randomBytes(16).toString('hex');
    const passwordHash = hashPasswordScrypt(password, salt);
    const record: StoredAdminCredential = {
      username,
      salt,
      passwordHash,
      claimedAt: new Date().toISOString(),
    };

    if (HAS_REMOTE_KV) {
      const existing = await kvGetJson<StoredAdminCredential>(KV_ADMIN_KEY);
      if (existing) {
        res.status(409).json({ error: 'Tài khoản quản trị đã được thiết lập trước đó.' });
        return;
      }
      await kvSetJson(KV_ADMIN_KEY, record);
    }

    try {
      ensureDataDir();
      fs.writeFileSync(ADMIN_CRED_FILE, JSON.stringify(record, null, 2), {
        encoding: 'utf8',
        flag: 'wx',
      });
    } catch {
      if (!HAS_REMOTE_KV) {
        res.status(409).json({ error: 'Tài khoản quản trị đã được thiết lập trước đó.' });
        return;
      }
    }

    const token = issueSessionToken(username);
    res.status(201).json({ token, username });
  });

  app.post('/api/admin/login', async (req, res) => {
    const status = await isAdminConfigured();
    if (!status.configured) {
      res.status(400).json({
        error: 'Chưa thiết lập mật khẩu quản trị lần đầu.',
        needsSetup: true,
      });
      return;
    }

    const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<string, unknown>;
    const username = typeof body.username === 'string' ? body.username : '';
    const password = typeof body.password === 'string' ? body.password : '';

    const valid = await verifyAdminLogin(username, password);
    if (!valid) {
      res.status(401).json({ error: 'Tài khoản hoặc mật khẩu không chính xác.' });
      return;
    }

    const cleanUser = username.trim();
    const token = issueSessionToken(cleanUser);
    res.json({ token, username: cleanUser });
  });

  app.post('/api/admin/logout', (req, res) => {
    const token = extractBearerToken(req);
    if (token) {
      revokedTokens.add(token);
    }
    res.json({ ok: true });
  });

  // ==========================================================================
  // Protected Admin CMS CRUD Endpoints
  // ==========================================================================
  app.post('/api/cms/:collection', requireAdminAuth, async (req, res) => {
    const collection = req.params.collection as CmsCollectionKey;
    if (!VALID_COLLECTIONS.has(collection)) {
      res.status(400).json({ error: 'Danh mục dữ liệu không hợp lệ.' });
      return;
    }

    try {
      const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<string, unknown>;
      const data = await readCmsData();
      const sanitized = sanitizeCmsItem(collection, body, data) as { id: string };
      if (collection === 'categories') {
        if (data.categories.some((c) => c.id === sanitized.id)) {
          res.status(409).json({ error: 'Loại sản phẩm với mã này đã tồn tại.' });
          return;
        }
        data.categories.push(sanitized as CategoryMenuBranch);
      } else {
        (data[collection] as unknown[]).unshift(sanitized);
        if (collection === 'products') {
          const prod = sanitized as SolarProduct;
          const cat = data.categories.find((c) => c.id === prod.category);
          if (cat && prod.brand && !cat.brands.some((b) => b.toLowerCase() === prod.brand.toLowerCase())) {
            cat.brands.push(prod.brand);
          }
        }
      }
      await writeCmsData(data);
      res.status(201).json({ item: sanitized, data });
    } catch (err) {
      res.status(400).json({
        error: err instanceof Error ? err.message : 'Dữ liệu nhập không hợp lệ.',
      });
    }
  });

  app.put('/api/cms/:collection/:id', requireAdminAuth, async (req, res) => {
    const collection = req.params.collection as CmsCollectionKey;
    const itemId = sanitizeString(req.params.id, 100);
    if (!VALID_COLLECTIONS.has(collection) || !itemId) {
      res.status(400).json({ error: 'Yêu cầu cập nhật không hợp lệ.' });
      return;
    }

    try {
      const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<string, unknown>;
      const data = await readCmsData();
      const list = data[collection] as Array<{ id: string }>;
      const idx = list.findIndex((entry) => entry.id === itemId);
      if (idx === -1) {
        res.status(404).json({ error: 'Không tìm thấy mục cần chỉnh sửa.' });
        return;
      }
      const sanitized = sanitizeCmsItem(collection, body, data, itemId) as { id: string };
      list[idx] = sanitized;

      if (collection === 'categories') {
        const updatedCat = sanitized as CategoryMenuBranch;
        data.products = data.products.map((prod) =>
          prod.category === updatedCat.id ? { ...prod, categoryLabel: updatedCat.label } : prod
        );
      } else if (collection === 'products') {
        const prod = sanitized as SolarProduct;
        const cat = data.categories.find((c) => c.id === prod.category);
        if (cat && prod.brand && !cat.brands.some((b) => b.toLowerCase() === prod.brand.toLowerCase())) {
          cat.brands.push(prod.brand);
        }
      }

      await writeCmsData(data);
      res.json({ item: sanitized, data });
    } catch (err) {
      res.status(400).json({
        error: err instanceof Error ? err.message : 'Dữ liệu cập nhật không hợp lệ.',
      });
    }
  });

  app.delete('/api/cms/:collection/:id', requireAdminAuth, async (req, res) => {
    const collection = req.params.collection as CmsCollectionKey;
    const itemId = sanitizeString(req.params.id, 100);
    if (!VALID_COLLECTIONS.has(collection) || !itemId) {
      res.status(400).json({ error: 'Yêu cầu xóa không hợp lệ.' });
      return;
    }

    const data = await readCmsData();
    const list = data[collection] as Array<{ id: string }>;
    if (collection === 'categories' && list.length <= 1) {
      res.status(400).json({ error: 'Cần giữ lại ít nhất 1 loại sản phẩm.' });
      return;
    }
    const before = list.length;
    const filtered = list.filter((entry) => entry.id !== itemId);
    if (filtered.length === before) {
      res.status(404).json({ error: 'Không tìm thấy mục cần xóa.' });
      return;
    }
    (data[collection] as unknown) = filtered;
    await writeCmsData(data);
    res.json({ ok: true, data });
  });

  app.put('/api/cms/contact', requireAdminAuth, async (req, res) => {
    const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<string, unknown>;
    const hotline = sanitizeString(body.hotline, 60);
    const zaloPhoneRaw = sanitizeString(body.zaloPhone, 40);
    const zaloDigits = zaloPhoneRaw.replace(/\D/g, '').slice(0, 15);
    const email = sanitizeString(body.email, 120);

    if (!hotline) {
      res.status(400).json({ error: 'Số hotline không được để trống.' });
      return;
    }
    if (!zaloDigits || zaloDigits.length < 8) {
      res.status(400).json({ error: 'Số điện thoại Zalo cần có tối thiểu 8 chữ số.' });
      return;
    }

    const data = await readCmsData();
    data.contactInfo = {
      hotline,
      workingHours: sanitizeString(body.workingHours, 100) || DEFAULT_CONTACT_INFO.workingHours,
      zaloPhone: zaloDigits,
      zaloButtonLabel: sanitizeString(body.zaloButtonLabel, 40) || 'Chat Zalo',
      email: email || DEFAULT_CONTACT_INFO.email,
      addressMain: sanitizeString(body.addressMain, 240) || DEFAULT_CONTACT_INFO.addressMain,
      addressBranch: sanitizeString(body.addressBranch, 240),
      footerAddress:
        sanitizeString(body.footerAddress, 260) ||
        sanitizeString(body.addressMain, 240) ||
        DEFAULT_CONTACT_INFO.footerAddress,
    };
    await writeCmsData(data);
    res.json({ contactInfo: data.contactInfo, data });
  });

  // ==========================================================================
  // Public Write-Only Lead Submission & Protected Admin Lead Management
  // ==========================================================================
  app.post('/api/leads', async (req, res) => {
    const ip = req.ip || 'unknown';
    const now = Date.now();
    const windowMs = 10 * 60 * 1000;
    const recent = (leadRateWindow.get(ip) || []).filter((ts) => now - ts < windowMs);
    if (recent.length >= 25) {
      res.status(429).json({ error: 'Bạn đã gửi quá nhiều yêu cầu, vui lòng thử lại sau ít phút.' });
      return;
    }
    recent.push(now);
    leadRateWindow.set(ip, recent);

    const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<string, unknown>;
    const customerName = sanitizeString(body.customerName, 120);
    const phone = sanitizeString(body.phone, 40);
    const phoneDigits = phone.replace(/\D/g, '');

    if (!customerName || phoneDigits.length < 8) {
      res.status(400).json({ error: 'Vui lòng nhập đầy đủ họ tên và số điện thoại hợp lệ.' });
      return;
    }

    const allowedSources = new Set<LeadSource>(['quote', 'contact', 'order']);
    const source: LeadSource = allowedSources.has(body.source as LeadSource)
      ? (body.source as LeadSource)
      : 'quote';

    const optionalPositiveNumber = (val: unknown): number | undefined => {
      if (val === undefined || val === null || val === '') return undefined;
      const n = Number(val);
      return Number.isFinite(n) && n > 0 ? n : undefined;
    };

    const newLead: LeadSubmission = {
      id: `lead-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`,
      source,
      status: 'new',
      createdAt: new Date().toISOString(),
      customerName,
      phone,
      city: sanitizeString(body.city, 180),
      roofType: sanitizeString(body.roofType, 80) || undefined,
      title: sanitizeString(body.title, 200) || 'Yêu cầu báo giá & tư vấn',
      subtitle: sanitizeString(body.subtitle, 220) || undefined,
      message: sanitizeString(body.message, 1200) || undefined,
      monthlyBillVnd: optionalPositiveNumber(body.monthlyBillVnd),
      requiredKwp: optionalPositiveNumber(body.requiredKwp),
      installedKwp: optionalPositiveNumber(body.installedKwp),
      estimatedPriceVnd: optionalPositiveNumber(body.estimatedPriceVnd),
      recommendedEquipment: sanitizeString(body.recommendedEquipment, 300) || undefined,
      adminNote: '',
    };

    const leads = await readLeads();
    leads.unshift(newLead);
    await writeLeads(leads);
    res.status(201).json({ ok: true, id: newLead.id });
  });

  app.get('/api/leads', requireAdminAuth, async (_req, res) => {
    res.json({ leads: await readLeads() });
  });

  app.put('/api/leads/:id', requireAdminAuth, async (req, res) => {
    const leadId = sanitizeString(req.params.id, 100);
    if (!leadId) {
      res.status(400).json({ error: 'Mã yêu cầu không hợp lệ.' });
      return;
    }
    const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<string, unknown>;
    const allowedStatuses = new Set<LeadStatus>(['new', 'contacted', 'quoted', 'closed']);
    const leads = await readLeads();
    const idx = leads.findIndex((item) => item.id === leadId);
    if (idx === -1) {
      res.status(404).json({ error: 'Không tìm thấy yêu cầu báo giá.' });
      return;
    }

    const current = leads[idx];
    const nextStatus = allowedStatuses.has(body.status as LeadStatus)
      ? (body.status as LeadStatus)
      : current.status;
    const nextNote =
      typeof body.adminNote === 'string'
        ? sanitizeString(body.adminNote, 1000)
        : current.adminNote || '';

    leads[idx] = {
      ...current,
      status: nextStatus,
      adminNote: nextNote,
    };
    await writeLeads(leads);
    res.json({ lead: leads[idx], leads });
  });

  app.delete('/api/leads/:id', requireAdminAuth, async (req, res) => {
    const leadId = sanitizeString(req.params.id, 100);
    if (!leadId) {
      res.status(400).json({ error: 'Mã yêu cầu không hợp lệ.' });
      return;
    }
    const leads = await readLeads();
    const filtered = leads.filter((item) => item.id !== leadId);
    if (filtered.length === leads.length) {
      res.status(404).json({ error: 'Không tìm thấy yêu cầu cần xóa.' });
      return;
    }
    await writeLeads(filtered);
    res.json({ ok: true, leads: filtered });
  });

  app.post('/api/cms/reset', requireAdminAuth, async (_req, res) => {
    const defaults = getDefaultCmsData();
    await writeCmsData(defaults);
    res.json({ ok: true, data: defaults });
  });

  return app;
}
