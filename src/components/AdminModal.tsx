import { FormEvent, useCallback, useEffect, useState } from 'react';
import {
  BookOpen,
  Droplets,
  FolderKanban,
  Inbox,
  KeyRound,
  LogOut,
  MessageCircle,
  Package,
  Pencil,
  Phone,
  Plus,
  RefreshCw,
  RotateCcw,
  Save,
  ShieldCheck,
  Tags,
  Trash2,
  Wrench,
  X,
} from 'lucide-react';
import {
  BlogPost,
  ContactInfo,
  LeadStatus,
  LeadSubmission,
  ProjectCase,
  SolarPumpSystem,
  buildTelUrl,
  buildZaloUrl,
} from '../data/pagesData';
import {
  CategoryMenuBranch,
  ProductVariant,
  SolarProduct,
  TurnkeyPackage,
  formatNumber,
  formatVnd,
} from '../data/solarData';
import { PaginationBar } from './PaginationBar';
import {
  getGoogleDriveFallbackUrl,
  normalizeImageUrl,
  parseImageLinkInput,
} from '../utils/imageUrl';
import { AdminLaunchAction, AdminTab } from './InlineAdminControls';

const ADMIN_ITEMS_PER_PAGE = 15;

export interface CmsDataState {
  categories: CategoryMenuBranch[];
  products: SolarProduct[];
  packages: TurnkeyPackage[];
  pumps: SolarPumpSystem[];
  projects: ProjectCase[];
  blogs: BlogPost[];
  contactInfo: ContactInfo;
}

interface AdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  cmsData: CmsDataState;
  onUpdateCmsData: (nextData: CmsDataState) => void;
  adminToken: string | null;
  adminUsername: string | null;
  onAuthSuccess: (token: string, username: string) => void;
  onLogout: () => void;
  launchAction?: AdminLaunchAction | null;
  onConsumeLaunchAction?: () => void;
  onQuickActionSaved?: (message: string) => void;
}

const IMAGE_PRESETS = [
  { label: 'Biệt thự lắp điện mặt trời', value: '/src/assets/images/hero_solar_villa_1795829399195.jpg' },
  { label: 'Biến tần Hybrid 1 pha', value: '/src/assets/images/product_solax_x1_hybrid_1795829400282.jpg' },
  { label: 'Biến tần Hybrid 3 pha', value: '/src/assets/images/product_solax_x3_hybrid_1795829401204.jpg' },
  { label: 'Biến tần Hòa lưới', value: '/src/assets/images/product_solax_ongrid_1795829401103.jpg' },
  { label: 'Pin lưu trữ Lithium', value: '/src/assets/images/product_solax_battery_1795829403265.jpg' },
  { label: 'Tấm pin N-Type TOPCon', value: '/src/assets/images/product_solar_panel_1795829403681.jpg' },
];

const ADMIN_TABS: { id: AdminTab; label: string; icon: typeof Package }[] = [
  { id: 'leads', label: 'Yêu cầu báo giá', icon: Inbox },
  { id: 'products', label: 'Sản phẩm', icon: Package },
  { id: 'categories', label: 'Loại & Hãng', icon: Tags },
  { id: 'packages', label: 'Lắp đặt trọn gói', icon: Wrench },
  { id: 'pumps', label: 'Solar Pump', icon: Droplets },
  { id: 'projects', label: 'Dự án', icon: FolderKanban },
  { id: 'blogs', label: 'Blog', icon: BookOpen },
  { id: 'contact', label: 'Liên hệ & Zalo', icon: Phone },
];

const LEAD_STATUS_OPTIONS: { value: LeadStatus; label: string }[] = [
  { value: 'new', label: 'Chờ tư vấn' },
  { value: 'contacted', label: 'Đang tư vấn' },
  { value: 'quoted', label: 'Đã gửi báo giá' },
  { value: 'closed', label: 'Hoàn tất' },
];

const LEAD_SOURCE_LABELS: Record<LeadSubmission['source'], string> = {
  quote: 'Nhận báo giá',
  contact: 'Form liên hệ',
  order: 'Đơn đặt hàng',
};

export function AdminModal({
  isOpen,
  onClose,
  cmsData,
  onUpdateCmsData,
  adminToken,
  adminUsername,
  onAuthSuccess,
  onLogout,
  launchAction,
  onConsumeLaunchAction,
  onQuickActionSaved,
}: AdminModalProps) {
  const [authStatus, setAuthStatus] = useState<{
    loading: boolean;
    configured: boolean;
    defaultUsername: string;
    source: 'env' | 'claimed' | 'unconfigured';
    storageMode: 'cloud-redis' | 'ephemeral-tmp' | 'local-disk';
  }>({
    loading: true,
    configured: true,
    defaultUsername: 'Admin',
    source: 'unconfigured',
    storageMode: 'local-disk',
  });

  // Auth form fields
  const [loginUser, setLoginUser] = useState('Admin');
  const [loginPassword, setLoginPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authSubmitting, setAuthSubmitting] = useState(false);

  // Dashboard state
  const [activeTab, setActiveTab] = useState<AdminTab>('leads');
  const [adminPage, setAdminPage] = useState<number>(1);
  const [adminProductQuery, setAdminProductQuery] = useState('');
  const [adminProductCategory, setAdminProductCategory] = useState('all');
  const [actionError, setActionError] = useState('');
  const [actionNotice, setActionNotice] = useState('');
  const [saving, setSaving] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Leads Inbox state (Admin-only via /api/leads)
  const [leads, setLeads] = useState<LeadSubmission[]>([]);
  const [leadsLoading, setLeadsLoading] = useState(false);
  const [leadFilter, setLeadFilter] = useState<'all' | LeadStatus>('all');
  const [leadNotes, setLeadNotes] = useState<Record<string, string>>({});

  // Contact Info Form State
  const [contactForm, setContactForm] = useState<ContactInfo>(cmsData.contactInfo);

  // Editor state (null = list mode, 'new' = creating, or existing ID = editing)
  const [editingId, setEditingId] = useState<string | null>(null);
  const [quickReturnToStorefront, setQuickReturnToStorefront] = useState(false);

  // Category & Brands Form State
  const [catForm, setCatForm] = useState({
    id: '',
    label: '',
    description: '',
    brands: [] as string[],
  });
  const [newBrandInput, setNewBrandInput] = useState('');

  // Product Form State
  const [prodForm, setProdForm] = useState({
    name: '',
    sku: '',
    brand: 'SolaX',
    category: 'inverter' as SolarProduct['category'],
    warranty: 'Bảo hành chính hãng 5–10 năm',
    availability: 'Sẵn hàng tại kho',
    images: [IMAGE_PRESETS[1].value] as string[],
    shortDesc: '',
    description: '',
    variants: [{ id: 'v1', label: '5.0 kW', priceVnd: 25_000_000, specHighlight: 'Phù hợp gia đình' }] as ProductVariant[],
    specsText: 'Hiệu suất tối đa: 98,0%\nCấp bảo vệ: IP65',
  });
  const [newImageLinkInput, setNewImageLinkInput] = useState('');

  // Turnkey Package Form State
  const [pkgForm, setPkgForm] = useState({
    name: '',
    subtitle: '',
    capacityKwp: 6.0,
    monthlyBillRange: 'Hóa đơn 2 – 3 triệu/tháng',
    systemType: 'storage' as TurnkeyPackage['systemType'],
    systemTypeLabel: 'Có lưu trữ Hybrid',
    priceVnd: 90_000_000,
    monthlyGenerationKwh: '800 – 900 kWh/tháng',
    inverterModel: '',
    batterySpec: '',
    panelSpec: '',
    warranty: 'Bảo hành hệ thống 5–10 năm',
    highlightsText: 'Trọn gói thiết bị chính hãng & nhân công lắp đặt',
    featured: false,
  });

  // Solar Pump Form State
  const [pumpForm, setPumpForm] = useState({
    name: '',
    powerHp: '3 HP (2.2 kW)',
    panelCapacity: '3.6 kWp (6 tấm 600Wp)',
    dailyWaterFlow: '60 – 85 m³/ngày',
    maxHead: 'Cột áp tối đa 60 m',
    inverterSpec: '',
    panelSpec: '',
    priceVnd: 35_000_000,
    application: '',
    highlightsText: 'Chạy trực tiếp từ nắng không cần ắc quy',
  });

  // Project Form State
  const [projForm, setProjForm] = useState({
    title: '',
    category: 'villa' as ProjectCase['category'],
    location: '',
    capacityKwp: '8.4 kWp',
    equipment: '',
    beforeBill: '3,200,000 đ/tháng',
    afterBill: '350,000 đ/tháng',
    completedDate: 'Tháng 11/2026',
    image: IMAGE_PRESETS[0].value,
    summary: '',
  });

  // Blog Form State
  const [blogForm, setBlogForm] = useState({
    title: '',
    category: 'guide' as BlogPost['category'],
    publishedAt: new Date().toLocaleDateString('vi-VN'),
    readTime: '4 phút đọc',
    excerpt: '',
    sections: [{ heading: '1. Giới thiệu tổng quan', content: '' }],
  });

  // Keep contact form synced with latest CMS contactInfo
  useEffect(() => {
    setContactForm(cmsData.contactInfo);
  }, [cmsData.contactInfo]);

  const fetchAdminLeads = useCallback(async () => {
    if (!adminToken) return;
    setLeadsLoading(true);
    try {
      const res = await fetch('/api/leads', {
        cache: 'no-store',
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      if (res.status === 401) {
        onLogout();
        return;
      }
      if (res.ok) {
        const data = await res.json();
        const list = Array.isArray(data.leads) ? (data.leads as LeadSubmission[]) : [];
        setLeads(list);
        setLeadNotes((prev) => {
          const next = { ...prev };
          for (const item of list) {
            if (next[item.id] === undefined) {
              next[item.id] = item.adminNote || '';
            }
          }
          return next;
        });
      }
    } catch {
      // Ignore transient refresh error
    } finally {
      setLeadsLoading(false);
    }
  }, [adminToken, onLogout]);

  // Check server admin status & load leads whenever modal opens
  useEffect(() => {
    if (!isOpen) return;
    let active = true;
    setAuthError('');
    setActionError('');
    setActionNotice('');

    fetch('/api/admin/status', {
      cache: 'no-store',
      headers: adminToken ? { Authorization: `Bearer ${adminToken}` } : undefined,
    })
      .then((res) => res.json())
      .then((data) => {
        if (!active) return;
        setAuthStatus({
          loading: false,
          configured: Boolean(data.configured),
          defaultUsername: data.defaultUsername || 'Admin',
          source: data.source || 'unconfigured',
          storageMode: data.storageMode || 'local-disk',
        });
        setLoginUser(data.defaultUsername || 'Admin');
        if (adminToken && !data.authenticated) {
          onLogout();
        } else if (adminToken && data.authenticated) {
          void fetchAdminLeads();
        }
      })
      .catch(() => {
        if (!active) return;
        setAuthStatus((prev) => ({ ...prev, loading: false }));
      });

    return () => {
      active = false;
    };
  }, [isOpen, adminToken, onLogout, fetchAdminLeads]);

  // Handle direct Create/Edit/Tab launch triggered from the public storefront
  useEffect(() => {
    if (!isOpen || !adminToken || !launchAction) return;

    setActiveTab(launchAction.tab);
    setAdminPage(1);
    setActionError('');
    setConfirmDeleteId(null);

    if (launchAction.type === 'create') {
      setQuickReturnToStorefront(true);
      setEditingId('new');
      if (launchAction.tab === 'categories') {
        setCatForm({ id: '', label: '', description: '', brands: [] });
        setNewBrandInput('');
      } else if (launchAction.tab === 'products') {
        const matchedCat =
          cmsData.categories.find((c) => c.id === launchAction.presetCategory) ??
          cmsData.categories[0];
        setProdForm({
          name: '',
          sku: '',
          brand: launchAction.presetBrand || matchedCat?.brands[0] || 'SolaX',
          category: matchedCat?.id || 'inverter',
          warranty: 'Bảo hành chính hãng 5–10 năm',
          availability: 'Sẵn hàng tại kho',
          images: [IMAGE_PRESETS[1].value],
          shortDesc: '',
          description: '',
          variants: [
            { id: `v-${Date.now()}`, label: '5.0 kW', priceVnd: 25_000_000, specHighlight: '' },
          ],
          specsText: 'Hiệu suất tối đa: 98,0%\nCấp bảo vệ: IP65',
        });
        setNewImageLinkInput('');
      } else if (launchAction.tab === 'packages') {
        setPkgForm({
          name: '',
          subtitle: '',
          capacityKwp: 6.0,
          monthlyBillRange: 'Hóa đơn 2 – 3 triệu/tháng',
          systemType: 'storage',
          systemTypeLabel: 'Có lưu trữ Hybrid',
          priceVnd: 90_000_000,
          monthlyGenerationKwh: '800 – 900 kWh/tháng',
          inverterModel: '',
          batterySpec: '',
          panelSpec: '',
          warranty: 'Bảo hành hệ thống 5–10 năm',
          highlightsText: 'Trọn gói thiết bị chính hãng & lắp đặt hoàn thiện',
          featured: false,
        });
      } else if (launchAction.tab === 'pumps') {
        setPumpForm({
          name: '',
          powerHp: '3 HP (2.2 kW)',
          panelCapacity: '3.6 kWp (6 tấm 600Wp)',
          dailyWaterFlow: '60 – 85 m³/ngày',
          maxHead: 'Cột áp tối đa 60 m',
          inverterSpec: '',
          panelSpec: '',
          priceVnd: 35_000_000,
          application: '',
          highlightsText: 'Chạy trực tiếp từ nắng không cần ắc quy',
        });
      } else if (launchAction.tab === 'projects') {
        setProjForm({
          title: '',
          category: 'villa',
          location: '',
          capacityKwp: '8.4 kWp',
          equipment: '',
          beforeBill: '3,000,000 đ/tháng',
          afterBill: '350,000 đ/tháng',
          completedDate: 'Tháng 11/2026',
          image: IMAGE_PRESETS[0].value,
          summary: '',
        });
      } else if (launchAction.tab === 'blogs') {
        setBlogForm({
          title: '',
          category: 'guide',
          publishedAt: new Date().toLocaleDateString('vi-VN'),
          readTime: '4 phút đọc',
          excerpt: '',
          sections: [{ heading: '1. Nội dung chính', content: '' }],
        });
      }
    } else if (launchAction.type === 'edit') {
      setQuickReturnToStorefront(true);
      if (launchAction.tab === 'products') {
        const item = cmsData.products.find((p) => p.id === launchAction.itemId);
        if (item) {
          setEditingId(item.id);
          const mergedImages: string[] = [];
          if (item.image?.trim()) mergedImages.push(item.image.trim());
          if (Array.isArray(item.images)) {
            for (const u of item.images) {
              const clean = u?.trim();
              if (clean && !mergedImages.includes(clean)) mergedImages.push(clean);
            }
          }
          setProdForm({
            name: item.name,
            sku: item.sku,
            brand: item.brand,
            category: item.category,
            warranty: item.warranty,
            availability: item.availability,
            images: mergedImages,
            shortDesc: item.shortDesc,
            description: item.description,
            variants:
              item.variants.length > 0
                ? item.variants.map((v) => ({ ...v }))
                : [{ id: 'v1', label: 'Tiêu chuẩn', priceVnd: 0, specHighlight: '' }],
            specsText: item.specs.map((s) => `${s.label}: ${s.value}`).join('\n'),
          });
          setNewImageLinkInput('');
        }
      } else if (launchAction.tab === 'categories') {
        const item = cmsData.categories.find((c) => c.id === launchAction.itemId);
        if (item) {
          setEditingId(item.id);
          setCatForm({
            id: item.id,
            label: item.label,
            description: item.description,
            brands: [...item.brands],
          });
          setNewBrandInput('');
        }
      } else if (launchAction.tab === 'packages') {
        const item = cmsData.packages.find((p) => p.id === launchAction.itemId);
        if (item) {
          setEditingId(item.id);
          setPkgForm({
            name: item.name,
            subtitle: item.subtitle,
            capacityKwp: item.capacityKwp,
            monthlyBillRange: item.monthlyBillRange,
            systemType: item.systemType,
            systemTypeLabel: item.systemTypeLabel,
            priceVnd: item.priceVnd,
            monthlyGenerationKwh: item.monthlyGenerationKwh,
            inverterModel: item.inverterModel,
            batterySpec: item.batterySpec,
            panelSpec: item.panelSpec,
            warranty: item.warranty,
            highlightsText: item.highlights.join('\n'),
            featured: Boolean(item.featured),
          });
        }
      } else if (launchAction.tab === 'pumps') {
        const item = cmsData.pumps.find((p) => p.id === launchAction.itemId);
        if (item) {
          setEditingId(item.id);
          setPumpForm({
            name: item.name,
            powerHp: item.powerHp,
            panelCapacity: item.panelCapacity,
            dailyWaterFlow: item.dailyWaterFlow,
            maxHead: item.maxHead,
            inverterSpec: item.inverterSpec,
            panelSpec: item.panelSpec,
            priceVnd: item.priceVnd,
            application: item.application,
            highlightsText: item.highlights.join('\n'),
          });
        }
      } else if (launchAction.tab === 'projects') {
        const item = cmsData.projects.find((p) => p.id === launchAction.itemId);
        if (item) {
          setEditingId(item.id);
          setProjForm({
            title: item.title,
            category: item.category,
            location: item.location,
            capacityKwp: item.capacityKwp,
            equipment: item.equipment,
            beforeBill: item.beforeBill,
            afterBill: item.afterBill,
            completedDate: item.completedDate,
            image: item.image,
            summary: item.summary,
          });
        }
      } else if (launchAction.tab === 'blogs') {
        const item = cmsData.blogs.find((b) => b.id === launchAction.itemId);
        if (item) {
          setEditingId(item.id);
          setBlogForm({
            title: item.title,
            category: item.category,
            publishedAt: item.publishedAt,
            readTime: item.readTime,
            excerpt: item.excerpt,
            sections:
              item.sections.length > 0
                ? item.sections.map((s) => ({ ...s }))
                : [{ heading: '1. Nội dung', content: '' }],
          });
        }
      }
    } else if (launchAction.type === 'tab') {
      setEditingId(null);
      setQuickReturnToStorefront(launchAction.tab === 'contact');
    }

    onConsumeLaunchAction?.();
  }, [isOpen, adminToken, launchAction, cmsData, onConsumeLaunchAction]);

  if (!isOpen) return null;

  const notify = (msg: string) => {
    setActionNotice(msg);
    setActionError('');
    window.setTimeout(() => {
      setActionNotice((curr) => (curr === msg ? '' : curr));
    }, 2800);
  };

  const handleAuthSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError('');

    if (!authStatus.configured) {
      if (loginPassword.length < 6) {
        setAuthError('Mật khẩu quản trị cần tối thiểu 6 ký tự.');
        return;
      }
      if (loginPassword !== confirmPassword) {
        setAuthError('Mật khẩu xác nhận không khớp.');
        return;
      }
    }

    setAuthSubmitting(true);
    try {
      const endpoint = authStatus.configured ? '/api/admin/login' : '/api/admin/setup';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: loginUser.trim(),
          password: loginPassword,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || 'Không thể xác thực tài khoản quản trị.');
        return;
      }
      setLoginPassword('');
      setConfirmPassword('');
      setAuthStatus((prev) => ({ ...prev, configured: true }));
      onAuthSuccess(data.token, data.username);
    } catch {
      setAuthError('Không thể kết nối máy chủ xác thực.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleServerLogout = async () => {
    if (adminToken) {
      try {
        await fetch('/api/admin/logout', {
          method: 'POST',
          headers: { Authorization: `Bearer ${adminToken}` },
        });
      } catch {
        // Ignore network failure on logout
      }
    }
    setEditingId(null);
    onLogout();
  };

  const handleAddBrandToCategory = () => {
    const entries = newBrandInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    if (entries.length === 0) return;

    setCatForm((prev) => {
      const existingLower = new Set(prev.brands.map((b) => b.toLowerCase()));
      const additions = entries.filter((entry) => !existingLower.has(entry.toLowerCase()));
      if (additions.length === 0) return prev;
      return { ...prev, brands: [...prev.brands, ...additions] };
    });
    setNewBrandInput('');
  };

  const startCreate = (tab: AdminTab) => {
    setActionError('');
    setConfirmDeleteId(null);
    setEditingId('new');
    if (tab === 'categories') {
      setCatForm({
        id: '',
        label: '',
        description: '',
        brands: [],
      });
      setNewBrandInput('');
    } else if (tab === 'products') {
      const firstCategory = cmsData.categories[0];
      setProdForm({
        name: '',
        sku: '',
        brand: firstCategory?.brands[0] || 'SolaX',
        category: firstCategory?.id || 'inverter',
        warranty: 'Bảo hành chính hãng 5–10 năm',
        availability: 'Sẵn hàng tại kho',
        images: [IMAGE_PRESETS[1].value],
        shortDesc: '',
        description: '',
        variants: [{ id: `v-${Date.now()}`, label: '5.0 kW', priceVnd: 25_000_000, specHighlight: '' }],
        specsText: 'Hiệu suất tối đa: 98,0%\nCấp bảo vệ: IP65',
      });
      setNewImageLinkInput('');
    } else if (tab === 'packages') {
      setPkgForm({
        name: '',
        subtitle: '',
        capacityKwp: 6.0,
        monthlyBillRange: 'Hóa đơn 2 – 3 triệu/tháng',
        systemType: 'storage',
        systemTypeLabel: 'Có lưu trữ Hybrid',
        priceVnd: 90_000_000,
        monthlyGenerationKwh: '800 – 900 kWh/tháng',
        inverterModel: '',
        batterySpec: '',
        panelSpec: '',
        warranty: 'Bảo hành hệ thống 5–10 năm',
        highlightsText: 'Trọn gói thiết bị chính hãng & lắp đặt hoàn thiện',
        featured: false,
      });
    } else if (tab === 'pumps') {
      setPumpForm({
        name: '',
        powerHp: '3 HP (2.2 kW)',
        panelCapacity: '3.6 kWp (6 tấm 600Wp)',
        dailyWaterFlow: '60 – 85 m³/ngày',
        maxHead: 'Cột áp tối đa 60 m',
        inverterSpec: '',
        panelSpec: '',
        priceVnd: 35_000_000,
        application: '',
        highlightsText: 'Chạy trực tiếp từ nắng không cần ắc quy',
      });
    } else if (tab === 'projects') {
      setProjForm({
        title: '',
        category: 'villa',
        location: '',
        capacityKwp: '8.4 kWp',
        equipment: '',
        beforeBill: '3,000,000 đ/tháng',
        afterBill: '350,000 đ/tháng',
        completedDate: 'Tháng 11/2026',
        image: IMAGE_PRESETS[0].value,
        summary: '',
      });
    } else if (tab === 'blogs') {
      setBlogForm({
        title: '',
        category: 'guide',
        publishedAt: new Date().toLocaleDateString('vi-VN'),
        readTime: '4 phút đọc',
        excerpt: '',
        sections: [{ heading: '1. Nội dung chính', content: '' }],
      });
    }
  };

  const startEditCategory = (item: CategoryMenuBranch) => {
    setActionError('');
    setEditingId(item.id);
    setCatForm({
      id: item.id,
      label: item.label,
      description: item.description,
      brands: [...item.brands],
    });
    setNewBrandInput('');
  };

  const startEditProduct = (item: SolarProduct) => {
    setActionError('');
    setEditingId(item.id);
    const mergedImages: string[] = [];
    if (item.image?.trim()) mergedImages.push(item.image.trim());
    if (Array.isArray(item.images)) {
      for (const u of item.images) {
        const clean = u?.trim();
        if (clean && !mergedImages.includes(clean)) mergedImages.push(clean);
      }
    }
    setProdForm({
      name: item.name,
      sku: item.sku,
      brand: item.brand,
      category: item.category,
      warranty: item.warranty,
      availability: item.availability,
      images: mergedImages,
      shortDesc: item.shortDesc,
      description: item.description,
      variants: item.variants.length > 0 ? item.variants.map((v) => ({ ...v })) : [{ id: 'v1', label: 'Tiêu chuẩn', priceVnd: 0, specHighlight: '' }],
      specsText: item.specs.map((s) => `${s.label}: ${s.value}`).join('\n'),
    });
    setNewImageLinkInput('');
  };

  const startEditPackage = (item: TurnkeyPackage) => {
    setActionError('');
    setEditingId(item.id);
    setPkgForm({
      name: item.name,
      subtitle: item.subtitle,
      capacityKwp: item.capacityKwp,
      monthlyBillRange: item.monthlyBillRange,
      systemType: item.systemType,
      systemTypeLabel: item.systemTypeLabel,
      priceVnd: item.priceVnd,
      monthlyGenerationKwh: item.monthlyGenerationKwh,
      inverterModel: item.inverterModel,
      batterySpec: item.batterySpec,
      panelSpec: item.panelSpec,
      warranty: item.warranty,
      highlightsText: item.highlights.join('\n'),
      featured: Boolean(item.featured),
    });
  };

  const startEditPump = (item: SolarPumpSystem) => {
    setActionError('');
    setEditingId(item.id);
    setPumpForm({
      name: item.name,
      powerHp: item.powerHp,
      panelCapacity: item.panelCapacity,
      dailyWaterFlow: item.dailyWaterFlow,
      maxHead: item.maxHead,
      inverterSpec: item.inverterSpec,
      panelSpec: item.panelSpec,
      priceVnd: item.priceVnd,
      application: item.application,
      highlightsText: item.highlights.join('\n'),
    });
  };

  const startEditProject = (item: ProjectCase) => {
    setActionError('');
    setEditingId(item.id);
    setProjForm({
      title: item.title,
      category: item.category,
      location: item.location,
      capacityKwp: item.capacityKwp,
      equipment: item.equipment,
      beforeBill: item.beforeBill,
      afterBill: item.afterBill,
      completedDate: item.completedDate,
      image: item.image,
      summary: item.summary,
    });
  };

  const startEditBlog = (item: BlogPost) => {
    setActionError('');
    setEditingId(item.id);
    setBlogForm({
      title: item.title,
      category: item.category,
      publishedAt: item.publishedAt,
      readTime: item.readTime,
      excerpt: item.excerpt,
      sections:
        item.sections.length > 0
          ? item.sections.map((s) => ({ ...s }))
          : [{ heading: '1. Nội dung', content: '' }],
    });
  };

  const buildPayloadForActiveTab = (): Record<string, unknown> => {
    switch (activeTab) {
      case 'categories': {
        const pendingBrands = newBrandInput
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean);
        const mergedBrands = Array.from(
          new Set([...catForm.brands.map((b) => b.trim()).filter(Boolean), ...pendingBrands])
        );
        return {
          id: editingId === 'new' ? catForm.id : editingId,
          label: catForm.label,
          description: catForm.description,
          brands: mergedBrands,
        };
      }
      case 'products': {
        const specs = prodForm.specsText
          .split('\n')
          .map((line) => line.trim())
          .filter(Boolean)
          .map((line) => {
            const sep = line.indexOf(':');
            if (sep === -1) return { label: 'Thông số', value: line };
            return { label: line.slice(0, sep).trim(), value: line.slice(sep + 1).trim() };
          });
        const pendingImageLinks = parseImageLinkInput(newImageLinkInput);
        const mergedImages = Array.from(
          new Set([
            ...prodForm.images.map((s) => normalizeImageUrl(s)).filter(Boolean),
            ...pendingImageLinks,
          ])
        ).slice(0, 12);
        return {
          name: prodForm.name,
          sku: prodForm.sku,
          brand: prodForm.brand,
          category: prodForm.category,
          warranty: prodForm.warranty,
          availability: prodForm.availability,
          image: mergedImages[0] || '',
          images: mergedImages,
          shortDesc: prodForm.shortDesc,
          description: prodForm.description || prodForm.shortDesc,
          variants: prodForm.variants,
          specs,
        };
      }
      case 'packages':
        return {
          name: pkgForm.name,
          subtitle: pkgForm.subtitle,
          capacityKwp: Number(pkgForm.capacityKwp) || 0,
          monthlyBillRange: pkgForm.monthlyBillRange,
          systemType: pkgForm.systemType,
          systemTypeLabel:
            pkgForm.systemTypeLabel ||
            (pkgForm.systemType === 'storage' ? 'Có lưu trữ Hybrid' : 'Không lưu trữ'),
          priceVnd: Number(pkgForm.priceVnd) || 0,
          monthlyGenerationKwh: pkgForm.monthlyGenerationKwh,
          inverterModel: pkgForm.inverterModel,
          batterySpec: pkgForm.batterySpec,
          panelSpec: pkgForm.panelSpec,
          warranty: pkgForm.warranty,
          highlights: pkgForm.highlightsText
            .split('\n')
            .map((l) => l.trim())
            .filter(Boolean),
          featured: pkgForm.featured,
        };
      case 'pumps':
        return {
          name: pumpForm.name,
          powerHp: pumpForm.powerHp,
          panelCapacity: pumpForm.panelCapacity,
          dailyWaterFlow: pumpForm.dailyWaterFlow,
          maxHead: pumpForm.maxHead,
          inverterSpec: pumpForm.inverterSpec,
          panelSpec: pumpForm.panelSpec,
          priceVnd: Number(pumpForm.priceVnd) || 0,
          application: pumpForm.application,
          highlights: pumpForm.highlightsText
            .split('\n')
            .map((l) => l.trim())
            .filter(Boolean),
        };
      case 'projects':
        return {
          title: projForm.title,
          category: projForm.category,
          location: projForm.location,
          capacityKwp: projForm.capacityKwp,
          equipment: projForm.equipment,
          beforeBill: projForm.beforeBill,
          afterBill: projForm.afterBill,
          completedDate: projForm.completedDate,
          image: normalizeImageUrl(projForm.image),
          summary: projForm.summary,
        };
      case 'blogs':
        return {
          title: blogForm.title,
          category: blogForm.category,
          publishedAt: blogForm.publishedAt,
          readTime: blogForm.readTime,
          excerpt: blogForm.excerpt,
          sections: blogForm.sections,
        };
      default:
        return {};
    }
  };

  const handleSaveContactInfo = async (e: FormEvent) => {
    e.preventDefault();
    if (!adminToken) return;
    setSaving(true);
    setActionError('');
    try {
      const res = await fetch('/api/cms/contact', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify(contactForm),
      });
      const result = await res.json();
      if (!res.ok) {
        if (res.status === 401) onLogout();
        setActionError(result.error || 'Không thể lưu thông tin liên hệ.');
        return;
      }
      onUpdateCmsData(result.data);
      const msg = 'Đã cập nhật thông tin liên hệ & số Zalo thành công.';
      if (quickReturnToStorefront) {
        setQuickReturnToStorefront(false);
        onClose();
        onQuickActionSaved?.(msg);
      } else {
        notify(msg);
      }
    } catch {
      setActionError('Lỗi kết nối máy chủ khi lưu thông tin liên hệ.');
    } finally {
      setSaving(false);
    }
  };

  const handleUpdateLead = async (leadId: string, status: LeadStatus, adminNote?: string) => {
    if (!adminToken) return;
    setSaving(true);
    setActionError('');
    try {
      const res = await fetch(`/api/leads/${encodeURIComponent(leadId)}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({ status, adminNote }),
      });
      const result = await res.json();
      if (!res.ok) {
        if (res.status === 401) onLogout();
        setActionError(result.error || 'Không thể cập nhật trạng thái tư vấn.');
        return;
      }
      if (Array.isArray(result.leads)) {
        setLeads(result.leads);
      }
      notify('Đã cập nhật trạng thái tư vấn khách hàng.');
    } catch {
      setActionError('Lỗi kết nối máy chủ khi cập nhật yêu cầu.');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteLead = async (leadId: string) => {
    if (!adminToken) return;
    setSaving(true);
    setActionError('');
    try {
      const res = await fetch(`/api/leads/${encodeURIComponent(leadId)}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      const result = await res.json();
      if (!res.ok) {
        if (res.status === 401) onLogout();
        setActionError(result.error || 'Không thể xóa yêu cầu này.');
        return;
      }
      if (Array.isArray(result.leads)) {
        setLeads(result.leads);
      }
      setConfirmDeleteId(null);
      notify('Đã xóa yêu cầu khỏi danh sách.');
    } catch {
      setActionError('Lỗi kết nối máy chủ khi xóa yêu cầu.');
    } finally {
      setSaving(false);
    }
  };

  const handleSaveItem = async (e: FormEvent) => {
    e.preventDefault();
    if (!adminToken || !editingId) return;
    setSaving(true);
    setActionError('');

    try {
      const payload = buildPayloadForActiveTab();
      const isNew = editingId === 'new';
      const url = isNew
        ? `/api/cms/${activeTab}`
        : `/api/cms/${activeTab}/${encodeURIComponent(editingId)}`;
      const res = await fetch(url, {
        method: isNew ? 'POST' : 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify(payload),
      });
      const result = await res.json();
      if (!res.ok) {
        if (res.status === 401) onLogout();
        setActionError(result.error || 'Không thể lưu thay đổi.');
        return;
      }
      onUpdateCmsData(result.data);
      setEditingId(null);
      const msg = isNew ? 'Đã thêm mục mới thành công.' : 'Đã cập nhật nội dung thành công.';
      if (quickReturnToStorefront) {
        setQuickReturnToStorefront(false);
        onClose();
        onQuickActionSaved?.(msg);
      } else {
        notify(msg);
      }
    } catch {
      setActionError('Lỗi kết nối máy chủ khi lưu dữ liệu.');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteItem = async (id: string) => {
    if (!adminToken) return;
    setSaving(true);
    setActionError('');
    try {
      const res = await fetch(`/api/cms/${activeTab}/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      const result = await res.json();
      if (!res.ok) {
        if (res.status === 401) onLogout();
        setActionError(result.error || 'Không thể xóa mục này.');
        return;
      }
      onUpdateCmsData(result.data);
      setConfirmDeleteId(null);
      notify('Đã xóa mục khỏi danh sách.');
    } catch {
      setActionError('Lỗi kết nối máy chủ khi xóa.');
    } finally {
      setSaving(false);
    }
  };

  const handleResetDefaults = async () => {
    if (!adminToken) return;
    setSaving(true);
    try {
      const res = await fetch('/api/cms/reset', {
        method: 'POST',
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      const result = await res.json();
      if (res.ok && result.data) {
        onUpdateCmsData(result.data);
        setEditingId(null);
        notify('Đã khôi phục dữ liệu mặc định ban đầu.');
      }
    } finally {
      setSaving(false);
    }
  };

  // ==========================================================================
  // VIEW 1: Authentication / First-Run Setup Gate
  // ==========================================================================
  if (!adminToken) {
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F223D]/70 backdrop-blur-xs p-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="admin-auth-title"
      >
        <div className="w-full max-w-md bg-white rounded-2xl border border-[#E5EAF0] shadow-2xl overflow-hidden">
          <div className="px-6 py-4 bg-[#0F223D] text-white flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <KeyRound className="w-4 h-4 text-[#F5A600]" aria-hidden="true" />
              <h2 id="admin-auth-title" className="font-display font-bold text-base">
                Quản trị nội dung AN VUI SOLAR
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 inline-flex items-center justify-center rounded-lg text-slate-300 hover:text-white hover:bg-white/10 cursor-pointer"
              aria-label="Đóng cửa sổ quản trị"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-6">
            {authStatus.loading ? (
              <p className="text-sm text-[#5C6F87] py-6 text-center">Đang kiểm tra trạng thái quản trị...</p>
            ) : (
              <form onSubmit={handleAuthSubmit} className="space-y-4">
                {!authStatus.configured ? (
                  <div className="p-3.5 rounded-xl bg-[#FFF8E6] border border-[#F5A600]/50 text-xs text-[#0F223D] leading-relaxed">
                    <p className="font-bold mb-1">Thiết lập tài khoản Admin lần đầu</p>
                    <p>
                      Mật khẩu quản trị chưa được cấu hình trong biến môi trường máy chủ. Hãy đặt mật
                      khẩu một lần (ví dụ: <strong>AnVui@123</strong>) để mở khóa trang quản trị.
                    </p>
                  </div>
                ) : (
                  <p className="text-sm text-[#5C6F87]">
                    Đăng nhập để thêm, chỉnh sửa hoặc xóa Sản phẩm, Loại &amp; Hãng, Lắp đặt trọn gói, Solar
                    Pump, Dự án, Blog và thông tin Liên hệ.
                  </p>
                )}

                <div>
                  <label htmlFor="admin-user" className="block text-sm font-semibold text-[#0F223D] mb-1.5">
                    Tài khoản
                  </label>
                  <input
                    id="admin-user"
                    type="text"
                    required
                    autoComplete="username"
                    value={loginUser}
                    onChange={(e) => setLoginUser(e.target.value)}
                    placeholder="Admin"
                    className="w-full h-11 px-3.5 text-sm text-[#0F223D] bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg focus:bg-white focus:border-[#F5A600] outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="admin-pass" className="block text-sm font-semibold text-[#0F223D] mb-1.5">
                    {authStatus.configured ? 'Mật khẩu' : 'Đặt mật khẩu quản trị'}
                  </label>
                  <input
                    id="admin-pass"
                    type="password"
                    required
                    autoComplete={authStatus.configured ? 'current-password' : 'new-password'}
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="Nhập mật khẩu quản trị"
                    className="w-full h-11 px-3.5 text-sm text-[#0F223D] bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg focus:bg-white focus:border-[#F5A600] outline-none"
                  />
                </div>

                {!authStatus.configured && (
                  <div>
                    <label
                      htmlFor="admin-pass-confirm"
                      className="block text-sm font-semibold text-[#0F223D] mb-1.5"
                    >
                      Xác nhận mật khẩu
                    </label>
                    <input
                      id="admin-pass-confirm"
                      type="password"
                      required
                      autoComplete="new-password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Nhập lại mật khẩu quản trị"
                      className="w-full h-11 px-3.5 text-sm text-[#0F223D] bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg focus:bg-white focus:border-[#F5A600] outline-none"
                    />
                  </div>
                )}

                {authError && (
                  <p className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                    {authError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={authSubmitting}
                  className="w-full py-3 px-4 text-sm font-bold text-[#0F223D] bg-[#F5A600] hover:bg-[#DE9500] disabled:opacity-60 rounded-lg transition-colors cursor-pointer min-h-[46px]"
                >
                  {authSubmitting
                    ? 'Đang xác thực...'
                    : authStatus.configured
                      ? 'Đăng nhập quản trị'
                      : 'Lưu mật khẩu & Mở trang quản trị'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ==========================================================================
  // VIEW 2: Authenticated Full-Featured CMS Dashboard
  // ==========================================================================
  const newLeadsCount = leads.filter((l) => l.status === 'new').length;
  const filteredLeads = leads.filter((l) => leadFilter === 'all' || l.status === leadFilter);

  const paginateAdminList = <T,>(items: T[]): { slice: T[]; safePage: number } => {
    const totalPages = Math.max(1, Math.ceil(items.length / ADMIN_ITEMS_PER_PAGE));
    const safePage = Math.min(Math.max(1, adminPage), totalPages);
    const start = (safePage - 1) * ADMIN_ITEMS_PER_PAGE;
    return {
      slice: items.slice(start, start + ADMIN_ITEMS_PER_PAGE),
      safePage,
    };
  };

  const filteredAdminProducts = cmsData.products.filter((item) => {
    const matchCat = adminProductCategory === 'all' || item.category === adminProductCategory;
    const q = adminProductQuery.trim().toLowerCase();
    const matchQ =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.brand.toLowerCase().includes(q) ||
      item.sku.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  const pagedLeads = paginateAdminList(filteredLeads);
  const pagedCategories = paginateAdminList(cmsData.categories);
  const pagedProducts = paginateAdminList(filteredAdminProducts);
  const pagedPackages = paginateAdminList(cmsData.packages);
  const pagedPumps = paginateAdminList(cmsData.pumps);
  const pagedProjects = paginateAdminList(cmsData.projects);
  const pagedBlogs = paginateAdminList(cmsData.blogs);

  const tabCount: Record<AdminTab, number | null> = {
    leads: leads.length,
    products: cmsData.products.length,
    categories: cmsData.categories.length,
    packages: cmsData.packages.length,
    pumps: cmsData.pumps.length,
    projects: cmsData.projects.length,
    blogs: cmsData.blogs.length,
    contact: null,
  };

  const selectedProductCategory = cmsData.categories.find((c) => c.id === prodForm.category);
  const suggestedBrandsForProduct = Array.from(
    new Set([
      ...(selectedProductCategory?.brands ?? []),
      ...cmsData.categories.flatMap((c) => c.brands),
    ])
  );

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0F223D]/70 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Trang quản trị nội dung AN VUI SOLAR"
    >
      <div className="w-full max-w-6xl h-[92vh] bg-white rounded-2xl border border-[#E5EAF0] shadow-2xl flex flex-col overflow-hidden">
        {/* Top Admin Bar */}
        <div className="px-5 sm:px-6 py-3.5 bg-[#0F223D] text-white flex flex-wrap items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-[#F5A600]" aria-hidden="true" />
            <div>
              <h2 className="font-display font-bold text-base leading-tight">
                Trang quản trị AN VUI SOLAR
              </h2>
              <p className="text-xs text-slate-300">
                Đang đăng nhập:{' '}
                <span className="text-[#F5A600] font-semibold">{adminUsername || 'Admin'}</span> ·{' '}
                {authStatus.storageMode === 'cloud-redis'
                  ? 'Đã kết nối Cloud Redis (đồng bộ mọi thiết bị)'
                  : authStatus.storageMode === 'ephemeral-tmp'
                    ? 'Chưa gắn Vercel Storage (Upstash Redis)'
                    : 'Phím tắt ẩn: Ctrl + X + 1'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleResetDefaults}
              disabled={saving}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-200 hover:text-white bg-white/10 hover:bg-white/15 rounded-lg cursor-pointer disabled:opacity-50"
              title="Khôi phục dữ liệu mẫu ban đầu"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Khôi phục mặc định</span>
            </button>
            <button
              type="button"
              onClick={handleServerLogout}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-200 hover:text-white bg-white/10 hover:bg-white/15 rounded-lg cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Đăng xuất</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setQuickReturnToStorefront(false);
                onClose();
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-[#0F223D] bg-[#F5A600] hover:bg-[#DE9500] rounded-lg cursor-pointer"
              title="Đóng bảng Admin và tiếp tục Thêm/Sửa/Xóa trực tiếp ngoài trang web"
            >
              <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Sửa ngoài web</span>
            </button>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="px-5 sm:px-6 py-3 bg-[#FAFBFD] border-b border-[#E5EAF0] flex items-center justify-between gap-4 overflow-x-auto shrink-0">
          <div className="flex items-center gap-1.5">
            {ADMIN_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab.id);
                    setAdminPage(1);
                    setEditingId(null);
                    setConfirmDeleteId(null);
                    setActionError('');
                    setQuickReturnToStorefront(false);
                  }}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#0F223D] text-white'
                      : 'bg-white border border-[#E5EAF0] text-[#334863] hover:text-[#0F223D]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{tab.label}</span>
                  {tabCount[tab.id] !== null && (
                    <span
                      className={`font-mono text-[11px] px-1.5 py-0.5 rounded tabular-nums ${
                        tab.id === 'leads' && newLeadsCount > 0 && !isActive
                          ? 'bg-[#F5A600] text-[#0F223D] font-bold'
                          : isActive
                            ? 'bg-[#F5A600] text-[#0F223D]'
                            : 'bg-[#F7F9FB] text-[#5C6F87]'
                      }`}
                    >
                      {tabCount[tab.id]}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {activeTab === 'leads' && (
            <button
              type="button"
              onClick={() => void fetchAdminLeads()}
              disabled={leadsLoading}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#0F223D] bg-white hover:bg-[#FFF8E6] border border-[#E5EAF0] rounded-lg whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${leadsLoading ? 'animate-spin' : ''}`} aria-hidden="true" />
              <span>Tải lại</span>
            </button>
          )}
        </div>

        {/* Status Banners */}
        {(authStatus.storageMode === 'ephemeral-tmp' || actionNotice || actionError) && (
          <div className="px-6 pt-3 shrink-0 space-y-2">
            {authStatus.storageMode === 'ephemeral-tmp' && (
              <p className="text-xs sm:text-sm font-medium text-amber-900 bg-amber-50 border border-amber-300 rounded-lg px-4 py-2.5">
                Website trên Vercel chưa kết nối cơ sở dữ liệu đám mây. Hãy vào trang dự án trên{' '}
                <strong>Vercel → tab Storage → Create Database → Upstash Redis → Connect Project</strong>{' '}
                rồi Redeploy để mọi chỉnh sửa lưu vĩnh viễn và đồng bộ trên mọi thiết bị.
              </p>
            )}
            {actionNotice && (
              <p className="text-xs sm:text-sm font-medium text-[#0F223D] bg-[#FFF8E6] border border-[#F5A600] rounded-lg px-4 py-2.5">
                {actionNotice}
              </p>
            )}
            {actionError && (
              <p className="text-xs sm:text-sm font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-4 py-2.5">
                {actionError}
              </p>
            )}
          </div>
        )}

        {/* Main Scrollable Workspace */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          {editingId ? (
            <form onSubmit={handleSaveItem} className="max-w-3xl mx-auto space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-[#E5EAF0]">
                <h3 className="font-display font-bold text-lg text-[#0F223D]">
                  {editingId === 'new' ? 'Thêm mục mới' : 'Chỉnh sửa thông tin'} ·{' '}
                  {ADMIN_TABS.find((t) => t.id === activeTab)?.label}
                </h3>
                <button
                  type="button"
                  onClick={() => setEditingId(null)}
                  className="text-xs font-semibold text-[#5C6F87] hover:text-[#0F223D] cursor-pointer"
                >
                  ← Quay lại danh sách
                </button>
              </div>

              {/* ===================== FORM: CATEGORIES & BRANDS ===================== */}
              {activeTab === 'categories' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#0F223D] mb-1">
                        Tên loại sản phẩm *
                      </label>
                      <input
                        type="text"
                        required
                        value={catForm.label}
                        onChange={(e) => setCatForm({ ...catForm, label: e.target.value })}
                        placeholder="Ví dụ: Tấm pin, Inverter, Pin lưu trữ..."
                        className="w-full h-10 px-3 text-sm bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg focus:bg-white focus:border-[#F5A600] outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#0F223D] mb-1">
                        Mã đường dẫn (tùy chọn)
                      </label>
                      <input
                        type="text"
                        disabled={editingId !== 'new'}
                        value={catForm.id}
                        onChange={(e) => setCatForm({ ...catForm, id: e.target.value })}
                        placeholder="Tự động tạo từ tên (VD: bien-tan)"
                        className="w-full h-10 px-3 text-sm font-mono bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg focus:bg-white focus:border-[#F5A600] outline-none disabled:opacity-65 disabled:cursor-not-allowed"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#0F223D] mb-1">
                      Mô tả ngắn hiển thị trên menu Sản phẩm
                    </label>
                    <input
                      type="text"
                      value={catForm.description}
                      onChange={(e) => setCatForm({ ...catForm, description: e.target.value })}
                      placeholder="Ví dụ: Biến tần Hybrid lưu trữ & Hòa lưới bám tải"
                      className="w-full h-10 px-3 text-sm bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg focus:bg-white focus:border-[#F5A600] outline-none"
                    />
                  </div>

                  <div className="p-4 rounded-xl bg-[#FAFBFD] border border-[#E5EAF0] space-y-3">
                    <div>
                      <span className="block text-xs font-bold text-[#0F223D]">
                        Danh sách hãng sản xuất thuộc loại này
                      </span>
                      <p className="text-xs text-[#5C6F87] mt-0.5">
                        Thêm, đổi tên hoặc xóa hãng. Danh sách này sẽ đồng bộ ngay vào menu sổ xuống Sản
                        phẩm và bộ lọc tìm kiếm.
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={newBrandInput}
                        onChange={(e) => setNewBrandInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleAddBrandToCategory();
                          }
                        }}
                        placeholder="Nhập tên hãng (VD: SolaX, AE Solar, Dyness...)"
                        className="flex-1 h-10 px-3 text-sm bg-white border border-[#D4DDE7] rounded-lg focus:border-[#F5A600] outline-none"
                      />
                      <button
                        type="button"
                        onClick={handleAddBrandToCategory}
                        className="inline-flex items-center gap-1.5 h-10 px-4 text-xs font-bold text-[#0F223D] bg-[#F5A600] hover:bg-[#DE9500] rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Thêm hãng</span>
                      </button>
                    </div>

                    {catForm.brands.length === 0 ? (
                      <p className="text-xs text-[#5C6F87] italic py-2">
                        Chưa có hãng nào được khai báo cho loại sản phẩm này.
                      </p>
                    ) : (
                      <div className="space-y-2 pt-1">
                        {catForm.brands.map((brandName, idx) => (
                          <div key={idx} className="flex items-center gap-2">
                            <input
                              type="text"
                              value={brandName}
                              onChange={(e) => {
                                const next = [...catForm.brands];
                                next[idx] = e.target.value;
                                setCatForm({ ...catForm, brands: next });
                              }}
                              aria-label={`Tên hãng ${idx + 1}`}
                              className="flex-1 h-9 px-3 text-xs font-medium text-[#0F223D] bg-white border border-[#D4DDE7] rounded-md focus:border-[#F5A600] outline-none"
                            />
                            <button
                              type="button"
                              onClick={() =>
                                setCatForm({
                                  ...catForm,
                                  brands: catForm.brands.filter((_, i) => i !== idx),
                                })
                              }
                              className="h-9 px-2.5 inline-flex items-center justify-center text-[#5C6F87] hover:text-red-700 hover:bg-red-50 rounded-md cursor-pointer"
                              aria-label={`Xóa hãng ${brandName}`}
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* ===================== FORM: PRODUCTS ===================== */}
              {activeTab === 'products' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#0F223D] mb-1">Tên sản phẩm *</label>
                      <input
                        type="text"
                        required
                        value={prodForm.name}
                        onChange={(e) => setProdForm({ ...prodForm, name: e.target.value })}
                        placeholder="Ví dụ: Biến tần SolaX X1-Hybrid G4"
                        className="w-full h-10 px-3 text-sm bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg focus:bg-white focus:border-[#F5A600] outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#0F223D] mb-1">Hãng sản xuất *</label>
                      <input
                        type="text"
                        required
                        list="admin-brand-suggestions"
                        value={prodForm.brand}
                        onChange={(e) => setProdForm({ ...prodForm, brand: e.target.value })}
                        placeholder="SolaX, AE Solar, Astronergy, Dyness, YJC..."
                        className="w-full h-10 px-3 text-sm bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg focus:bg-white focus:border-[#F5A600] outline-none"
                      />
                      <datalist id="admin-brand-suggestions">
                        {suggestedBrandsForProduct.map((brand) => (
                          <option key={brand} value={brand} />
                        ))}
                      </datalist>
                      {selectedProductCategory && selectedProductCategory.brands.length > 0 && (
                        <div className="mt-1.5 flex flex-wrap items-center gap-1">
                          {selectedProductCategory.brands.map((brand) => (
                            <button
                              key={brand}
                              type="button"
                              onClick={() => setProdForm({ ...prodForm, brand })}
                              className={`px-2 py-0.5 text-[11px] font-medium rounded border transition-colors cursor-pointer ${
                                prodForm.brand.toLowerCase() === brand.toLowerCase()
                                  ? 'bg-[#0F223D] text-white border-[#0F223D]'
                                  : 'bg-[#FAFBFD] text-[#334863] border-[#E5EAF0] hover:border-[#F5A600]'
                              }`}
                            >
                              {brand}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#0F223D] mb-1">Loại sản phẩm</label>
                      <select
                        value={prodForm.category}
                        onChange={(e) =>
                          setProdForm({
                            ...prodForm,
                            category: e.target.value,
                          })
                        }
                        className="w-full h-10 px-3 text-sm bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg focus:bg-white focus:border-[#F5A600] outline-none"
                      >
                        {cmsData.categories.map((cat) => (
                          <option key={cat.id} value={cat.id}>
                            {cat.label}
                          </option>
                        ))}
                        {!cmsData.categories.some((cat) => cat.id === prodForm.category) && (
                          <option value={prodForm.category}>{prodForm.category}</option>
                        )}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#0F223D] mb-1">Mã SKU</label>
                      <input
                        type="text"
                        value={prodForm.sku}
                        onChange={(e) => setProdForm({ ...prodForm, sku: e.target.value })}
                        placeholder="SLX-X1H-G4"
                        className="w-full h-10 px-3 text-sm bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg focus:bg-white focus:border-[#F5A600] outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#0F223D] mb-1">Bảo hành</label>
                      <input
                        type="text"
                        value={prodForm.warranty}
                        onChange={(e) => setProdForm({ ...prodForm, warranty: e.target.value })}
                        className="w-full h-10 px-3 text-sm bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg focus:bg-white focus:border-[#F5A600] outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#0F223D] mb-1">
                        Thêm nhanh ảnh kho mẫu
                      </label>
                      <select
                        value=""
                        onChange={(e) => {
                          const val = e.target.value;
                          if (val && !prodForm.images.includes(val)) {
                            setProdForm({ ...prodForm, images: [...prodForm.images, val].slice(0, 12) });
                          }
                        }}
                        className="w-full h-10 px-3 text-sm bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg focus:bg-white focus:border-[#F5A600] outline-none"
                      >
                        <option value="">-- Chọn ảnh mẫu để thêm vào thư viện --</option>
                        {IMAGE_PRESETS.map((preset) => (
                          <option key={preset.value} value={preset.value}>
                            + {preset.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Multi-image Link Manager */}
                  <div className="p-4 rounded-xl bg-[#FAFBFD] border border-[#E5EAF0] space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <label className="block text-xs font-bold text-[#0F223D]">
                          Thư viện hình ảnh sản phẩm ({prodForm.images.length}/12 ảnh)
                        </label>
                        <p className="text-[11px] text-[#5C6F87] mt-0.5">
                          Hỗ trợ link chia sẻ <strong>Google Drive</strong> (bật quyền “Bất kỳ ai có đường liên kết”) hoặc link ảnh trực tiếp. Dán nhiều link mỗi dòng 1 link.
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-2">
                      <textarea
                        rows={2}
                        value={newImageLinkInput}
                        onChange={(e) => setNewImageLinkInput(e.target.value)}
                        placeholder={'Dán link Google Drive (https://drive.google.com/file/d/.../view) hoặc link ảnh https://...\nCó thể dán nhiều link cùng lúc, mỗi dòng 1 link'}
                        className="flex-1 p-2.5 text-xs text-[#0F223D] bg-white border border-[#D4DDE7] rounded-lg focus:border-[#F5A600] outline-none font-mono"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const urls = parseImageLinkInput(newImageLinkInput);
                          if (urls.length === 0) return;
                          setProdForm((prev) => ({
                            ...prev,
                            images: Array.from(new Set([...prev.images, ...urls])).slice(0, 12),
                          }));
                          setNewImageLinkInput('');
                        }}
                        className="sm:self-stretch px-4 py-2 text-xs font-bold text-[#0F223D] bg-[#F5A600] hover:bg-[#DE9500] rounded-lg whitespace-nowrap cursor-pointer inline-flex items-center justify-center gap-1.5"
                      >
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Thêm ảnh</span>
                      </button>
                    </div>

                    {prodForm.images.length === 0 ? (
                      <p className="text-xs text-[#5C6F87] italic py-2">
                        Chưa có link ảnh nào. Hệ thống sẽ dùng ảnh mặc định theo loại sản phẩm.
                      </p>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                        {prodForm.images.map((url, idx) => (
                          <div
                            key={`${url}-${idx}`}
                            className={`p-2.5 rounded-lg bg-white border flex items-center gap-3 ${
                              idx === 0 ? 'border-[#F5A600] ring-1 ring-[#F5A600]/30' : 'border-[#E5EAF0]'
                            }`}
                          >
                            <div className="w-16 h-14 shrink-0 rounded-md bg-white border border-[#EEF2F6] p-1 flex items-center justify-center overflow-hidden">
                              <img
                                src={normalizeImageUrl(url)}
                                alt={`Ảnh ${idx + 1}`}
                                referrerPolicy="no-referrer"
                                onError={(e) => {
                                  const driveFb = getGoogleDriveFallbackUrl(url);
                                  if (driveFb && e.currentTarget.dataset.driveTried !== '1') {
                                    e.currentTarget.dataset.driveTried = '1';
                                    e.currentTarget.src = driveFb;
                                  }
                                }}
                                className="max-w-full max-h-full object-contain"
                              />
                            </div>
                            <div className="min-w-0 flex-1 space-y-1">
                              <div className="flex items-center gap-1.5">
                                {idx === 0 ? (
                                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#FFF8E6] text-[#D48D00] border border-[#F5A600]/40">
                                    Ảnh chính
                                  </span>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setProdForm((prev) => {
                                        const rest = prev.images.filter((_, i) => i !== idx);
                                        return { ...prev, images: [url, ...rest] };
                                      });
                                    }}
                                    className="text-[10px] font-semibold text-[#0F223D] hover:text-[#D48D00] underline cursor-pointer"
                                  >
                                    Đặt làm ảnh chính
                                  </button>
                                )}
                              </div>
                              <input
                                type="text"
                                value={url}
                                onChange={(e) => {
                                  const next = [...prodForm.images];
                                  next[idx] = e.target.value;
                                  setProdForm({ ...prodForm, images: next });
                                }}
                                onBlur={() => {
                                  const normalized = normalizeImageUrl(url);
                                  if (normalized && normalized !== url) {
                                    const next = [...prodForm.images];
                                    next[idx] = normalized;
                                    setProdForm({ ...prodForm, images: next });
                                  }
                                }}
                                aria-label={`Link ảnh ${idx + 1}`}
                                className="w-full h-7 px-2 text-[11px] font-mono text-[#334863] bg-[#F7F9FB] border border-[#E5EAF0] rounded focus:bg-white focus:border-[#F5A600] outline-none"
                              />
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                setProdForm((prev) => ({
                                  ...prev,
                                  images: prev.images.filter((_, i) => i !== idx),
                                }))
                              }
                              className="w-8 h-8 shrink-0 inline-flex items-center justify-center text-[#5C6F87] hover:text-red-700 hover:bg-red-50 rounded-md cursor-pointer"
                              aria-label={`Xóa ảnh ${idx + 1}`}
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#0F223D] mb-1">Mô tả ngắn</label>
                    <input
                      type="text"
                      value={prodForm.shortDesc}
                      onChange={(e) => setProdForm({ ...prodForm, shortDesc: e.target.value })}
                      className="w-full h-10 px-3 text-sm bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg focus:bg-white focus:border-[#F5A600] outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#0F223D] mb-1">Mô tả chi tiết</label>
                    <textarea
                      rows={3}
                      value={prodForm.description}
                      onChange={(e) => setProdForm({ ...prodForm, description: e.target.value })}
                      className="w-full p-3 text-sm bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg focus:bg-white focus:border-[#F5A600] outline-none resize-none"
                    />
                  </div>

                  {/* Variants Editor */}
                  <div className="p-4 rounded-xl bg-[#FAFBFD] border border-[#E5EAF0] space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#0F223D]">Phiên bản công suất &amp; Giá bán (VNĐ)</span>
                      <button
                        type="button"
                        onClick={() =>
                          setProdForm({
                            ...prodForm,
                            variants: [
                              ...prodForm.variants,
                              { id: `v-${Date.now()}`, label: 'Phiên bản mới', priceVnd: 10_000_000, specHighlight: '' },
                            ],
                          })
                        }
                        className="text-xs font-semibold text-[#D48D00] hover:text-[#0F223D] cursor-pointer"
                      >
                        + Thêm phiên bản
                      </button>
                    </div>
                    {prodForm.variants.map((variant, idx) => (
                      <div key={variant.id} className="grid grid-cols-12 gap-2 items-center">
                        <input
                          type="text"
                          value={variant.label}
                          onChange={(e) => {
                            const next = [...prodForm.variants];
                            next[idx] = { ...variant, label: e.target.value };
                            setProdForm({ ...prodForm, variants: next });
                          }}
                          placeholder="Ví dụ: 5.0 kW"
                          className="col-span-4 h-9 px-2.5 text-xs bg-white border border-[#D4DDE7] rounded-md"
                        />
                        <input
                          type="number"
                          min={0}
                          value={variant.priceVnd}
                          onChange={(e) => {
                            const next = [...prodForm.variants];
                            next[idx] = { ...variant, priceVnd: Number(e.target.value) || 0 };
                            setProdForm({ ...prodForm, variants: next });
                          }}
                          placeholder="Giá VNĐ"
                          className="col-span-3 h-9 px-2.5 text-xs bg-white border border-[#D4DDE7] rounded-md tabular-nums"
                        />
                        <input
                          type="text"
                          value={variant.specHighlight}
                          onChange={(e) => {
                            const next = [...prodForm.variants];
                            next[idx] = { ...variant, specHighlight: e.target.value };
                            setProdForm({ ...prodForm, variants: next });
                          }}
                          placeholder="Ghi chú ngắn"
                          className="col-span-4 h-9 px-2.5 text-xs bg-white border border-[#D4DDE7] rounded-md"
                        />
                        <button
                          type="button"
                          disabled={prodForm.variants.length <= 1}
                          onClick={() =>
                            setProdForm({
                              ...prodForm,
                              variants: prodForm.variants.filter((_, i) => i !== idx),
                            })
                          }
                          className="col-span-1 h-9 inline-flex items-center justify-center text-[#5C6F87] hover:text-red-700 disabled:opacity-30 cursor-pointer"
                          aria-label="Xóa phiên bản"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#0F223D] mb-1">
                      Thông số kỹ thuật (mỗi dòng định dạng Tên: Giá trị)
                    </label>
                    <textarea
                      rows={4}
                      value={prodForm.specsText}
                      onChange={(e) => setProdForm({ ...prodForm, specsText: e.target.value })}
                      className="w-full p-3 text-xs font-mono bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg focus:bg-white focus:border-[#F5A600] outline-none"
                    />
                  </div>
                </div>
              )}

              {/* ===================== FORM: PACKAGES ===================== */}
              {activeTab === 'packages' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#0F223D] mb-1">Tên gói lắp đặt *</label>
                      <input
                        type="text"
                        required
                        value={pkgForm.name}
                        onChange={(e) => setPkgForm({ ...pkgForm, name: e.target.value })}
                        className="w-full h-10 px-3 text-sm bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg focus:bg-white focus:border-[#F5A600] outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#0F223D] mb-1">Loại hệ thống</label>
                      <select
                        value={pkgForm.systemType}
                        onChange={(e) =>
                          setPkgForm({
                            ...pkgForm,
                            systemType: e.target.value as TurnkeyPackage['systemType'],
                            systemTypeLabel:
                              e.target.value === 'storage' ? 'Có lưu trữ Hybrid' : 'Không lưu trữ',
                          })
                        }
                        className="w-full h-10 px-3 text-sm bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg focus:bg-white focus:border-[#F5A600] outline-none"
                      >
                        <option value="storage">Có lưu trữ (Hybrid)</option>
                        <option value="no-storage">Không lưu trữ (Bám tải)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#0F223D] mb-1">Công suất (kWp)</label>
                      <input
                        type="number"
                        step="0.1"
                        min={0}
                        value={pkgForm.capacityKwp}
                        onChange={(e) => setPkgForm({ ...pkgForm, capacityKwp: Number(e.target.value) })}
                        className="w-full h-10 px-3 text-sm bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg tabular-nums"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#0F223D] mb-1">Giá trọn gói (VNĐ)</label>
                      <input
                        type="number"
                        min={0}
                        step={100000}
                        value={pkgForm.priceVnd}
                        onChange={(e) => setPkgForm({ ...pkgForm, priceVnd: Number(e.target.value) })}
                        className="w-full h-10 px-3 text-sm bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg tabular-nums"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#0F223D] mb-1">Hóa đơn điện phù hợp</label>
                      <input
                        type="text"
                        value={pkgForm.monthlyBillRange}
                        onChange={(e) => setPkgForm({ ...pkgForm, monthlyBillRange: e.target.value })}
                        className="w-full h-10 px-3 text-sm bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#0F223D] mb-1">Sản lượng điện/tháng</label>
                      <input
                        type="text"
                        value={pkgForm.monthlyGenerationKwh}
                        onChange={(e) => setPkgForm({ ...pkgForm, monthlyGenerationKwh: e.target.value })}
                        className="w-full h-10 px-3 text-sm bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#0F223D] mb-1">Biến tần (Inverter)</label>
                      <input
                        type="text"
                        value={pkgForm.inverterModel}
                        onChange={(e) => setPkgForm({ ...pkgForm, inverterModel: e.target.value })}
                        className="w-full h-10 px-3 text-sm bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#0F223D] mb-1">Lưu trữ điện</label>
                      <input
                        type="text"
                        value={pkgForm.batterySpec}
                        onChange={(e) => setPkgForm({ ...pkgForm, batterySpec: e.target.value })}
                        className="w-full h-10 px-3 text-sm bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0F223D] mb-1">Hệ tấm pin</label>
                    <input
                      type="text"
                      value={pkgForm.panelSpec}
                      onChange={(e) => setPkgForm({ ...pkgForm, panelSpec: e.target.value })}
                      className="w-full h-10 px-3 text-sm bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0F223D] mb-1">
                      Điểm nổi bật (mỗi dòng 1 ý)
                    </label>
                    <textarea
                      rows={3}
                      value={pkgForm.highlightsText}
                      onChange={(e) => setPkgForm({ ...pkgForm, highlightsText: e.target.value })}
                      className="w-full p-3 text-sm bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg"
                    />
                  </div>
                  <label className="inline-flex items-center gap-2 text-sm text-[#0F223D] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={pkgForm.featured}
                      onChange={(e) => setPkgForm({ ...pkgForm, featured: e.target.checked })}
                      className="accent-[#0F223D]"
                    />
                    <span>Đánh dấu là gói nổi bật (viền vàng SolaX)</span>
                  </label>
                </div>
              )}

              {/* ===================== FORM: SOLAR PUMP ===================== */}
              {activeTab === 'pumps' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#0F223D] mb-1">Tên hệ Solar Pump *</label>
                      <input
                        type="text"
                        required
                        value={pumpForm.name}
                        onChange={(e) => setPumpForm({ ...pumpForm, name: e.target.value })}
                        className="w-full h-10 px-3 text-sm bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#0F223D] mb-1">Giá trọn bộ (VNĐ)</label>
                      <input
                        type="number"
                        min={0}
                        step={100000}
                        value={pumpForm.priceVnd}
                        onChange={(e) => setPumpForm({ ...pumpForm, priceVnd: Number(e.target.value) })}
                        className="w-full h-10 px-3 text-sm bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg tabular-nums"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#0F223D] mb-1">Công suất bơm (HP / kW)</label>
                      <input
                        type="text"
                        value={pumpForm.powerHp}
                        onChange={(e) => setPumpForm({ ...pumpForm, powerHp: e.target.value })}
                        className="w-full h-10 px-3 text-sm bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#0F223D] mb-1">Công suất tấm pin</label>
                      <input
                        type="text"
                        value={pumpForm.panelCapacity}
                        onChange={(e) => setPumpForm({ ...pumpForm, panelCapacity: e.target.value })}
                        className="w-full h-10 px-3 text-sm bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#0F223D] mb-1">Lưu lượng nước/ngày</label>
                      <input
                        type="text"
                        value={pumpForm.dailyWaterFlow}
                        onChange={(e) => setPumpForm({ ...pumpForm, dailyWaterFlow: e.target.value })}
                        className="w-full h-10 px-3 text-sm bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#0F223D] mb-1">Cột áp tối đa</label>
                      <input
                        type="text"
                        value={pumpForm.maxHead}
                        onChange={(e) => setPumpForm({ ...pumpForm, maxHead: e.target.value })}
                        className="w-full h-10 px-3 text-sm bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#0F223D] mb-1">Biến tần bơm</label>
                      <input
                        type="text"
                        value={pumpForm.inverterSpec}
                        onChange={(e) => setPumpForm({ ...pumpForm, inverterSpec: e.target.value })}
                        className="w-full h-10 px-3 text-sm bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#0F223D] mb-1">Hệ tấm pin</label>
                      <input
                        type="text"
                        value={pumpForm.panelSpec}
                        onChange={(e) => setPumpForm({ ...pumpForm, panelSpec: e.target.value })}
                        className="w-full h-10 px-3 text-sm bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0F223D] mb-1">Ứng dụng phù hợp</label>
                    <input
                      type="text"
                      value={pumpForm.application}
                      onChange={(e) => setPumpForm({ ...pumpForm, application: e.target.value })}
                      className="w-full h-10 px-3 text-sm bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0F223D] mb-1">
                      Ưu điểm nổi bật (mỗi dòng 1 ý)
                    </label>
                    <textarea
                      rows={3}
                      value={pumpForm.highlightsText}
                      onChange={(e) => setPumpForm({ ...pumpForm, highlightsText: e.target.value })}
                      className="w-full p-3 text-sm bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg"
                    />
                  </div>
                </div>
              )}

              {/* ===================== FORM: PROJECTS ===================== */}
              {activeTab === 'projects' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#0F223D] mb-1">Tên dự án *</label>
                      <input
                        type="text"
                        required
                        value={projForm.title}
                        onChange={(e) => setProjForm({ ...projForm, title: e.target.value })}
                        className="w-full h-10 px-3 text-sm bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#0F223D] mb-1">Phân loại</label>
                      <select
                        value={projForm.category}
                        onChange={(e) =>
                          setProjForm({ ...projForm, category: e.target.value as ProjectCase['category'] })
                        }
                        className="w-full h-10 px-3 text-sm bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg"
                      >
                        <option value="villa">Biệt thự</option>
                        <option value="residential">Hộ gia đình</option>
                        <option value="commercial">Kinh doanh &amp; Nông nghiệp</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#0F223D] mb-1">Địa điểm</label>
                      <input
                        type="text"
                        value={projForm.location}
                        onChange={(e) => setProjForm({ ...projForm, location: e.target.value })}
                        className="w-full h-10 px-3 text-sm bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#0F223D] mb-1">Công suất lắp đặt</label>
                      <input
                        type="text"
                        value={projForm.capacityKwp}
                        onChange={(e) => setProjForm({ ...projForm, capacityKwp: e.target.value })}
                        className="w-full h-10 px-3 text-sm bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#0F223D] mb-1">Hóa đơn trước lắp</label>
                      <input
                        type="text"
                        value={projForm.beforeBill}
                        onChange={(e) => setProjForm({ ...projForm, beforeBill: e.target.value })}
                        className="w-full h-10 px-3 text-sm bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#0F223D] mb-1">Hóa đơn sau lắp</label>
                      <input
                        type="text"
                        value={projForm.afterBill}
                        onChange={(e) => setProjForm({ ...projForm, afterBill: e.target.value })}
                        className="w-full h-10 px-3 text-sm bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#0F223D] mb-1">Thời gian hoàn thành</label>
                      <input
                        type="text"
                        value={projForm.completedDate}
                        onChange={(e) => setProjForm({ ...projForm, completedDate: e.target.value })}
                        className="w-full h-10 px-3 text-sm bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#0F223D] mb-1">Ảnh dự án (chọn mẫu)</label>
                      <select
                        value={IMAGE_PRESETS.some((p) => p.value === projForm.image) ? projForm.image : '__custom'}
                        onChange={(e) => {
                          if (e.target.value !== '__custom') {
                            setProjForm({ ...projForm, image: e.target.value });
                          }
                        }}
                        className="w-full h-10 px-3 text-sm bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg"
                      >
                        {IMAGE_PRESETS.map((preset) => (
                          <option key={preset.value} value={preset.value}>
                            {preset.label}
                          </option>
                        ))}
                        <option value="__custom">URL tùy chỉnh</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0F223D] mb-1">Cấu hình thiết bị</label>
                    <input
                      type="text"
                      value={projForm.equipment}
                      onChange={(e) => setProjForm({ ...projForm, equipment: e.target.value })}
                      className="w-full h-10 px-3 text-sm bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0F223D] mb-1">Tóm tắt công trình</label>
                    <textarea
                      rows={3}
                      value={projForm.summary}
                      onChange={(e) => setProjForm({ ...projForm, summary: e.target.value })}
                      className="w-full p-3 text-sm bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg"
                    />
                  </div>
                </div>
              )}

              {/* ===================== FORM: BLOGS ===================== */}
              {activeTab === 'blogs' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#0F223D] mb-1">Tiêu đề bài viết *</label>
                    <input
                      type="text"
                      required
                      value={blogForm.title}
                      onChange={(e) => setBlogForm({ ...blogForm, title: e.target.value })}
                      className="w-full h-10 px-3 text-sm bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#0F223D] mb-1">Danh mục</label>
                      <select
                        value={blogForm.category}
                        onChange={(e) =>
                          setBlogForm({ ...blogForm, category: e.target.value as BlogPost['category'] })
                        }
                        className="w-full h-10 px-3 text-sm bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg"
                      >
                        <option value="guide">Kinh nghiệm lắp đặt</option>
                        <option value="solax">Kỹ thuật SolaX</option>
                        <option value="savings">Tối ưu tiền điện</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#0F223D] mb-1">Ngày đăng</label>
                      <input
                        type="text"
                        value={blogForm.publishedAt}
                        onChange={(e) => setBlogForm({ ...blogForm, publishedAt: e.target.value })}
                        className="w-full h-10 px-3 text-sm bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#0F223D] mb-1">Thời gian đọc</label>
                      <input
                        type="text"
                        value={blogForm.readTime}
                        onChange={(e) => setBlogForm({ ...blogForm, readTime: e.target.value })}
                        className="w-full h-10 px-3 text-sm bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0F223D] mb-1">Mô tả ngắn</label>
                    <textarea
                      rows={2}
                      value={blogForm.excerpt}
                      onChange={(e) => setBlogForm({ ...blogForm, excerpt: e.target.value })}
                      className="w-full p-3 text-sm bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg"
                    />
                  </div>

                  <div className="p-4 rounded-xl bg-[#FAFBFD] border border-[#E5EAF0] space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#0F223D]">Các đoạn nội dung bài viết</span>
                      <button
                        type="button"
                        onClick={() =>
                          setBlogForm({
                            ...blogForm,
                            sections: [...blogForm.sections, { heading: '', content: '' }],
                          })
                        }
                        className="text-xs font-semibold text-[#D48D00] hover:text-[#0F223D] cursor-pointer"
                      >
                        + Thêm đoạn
                      </button>
                    </div>
                    {blogForm.sections.map((sec, idx) => (
                      <div key={idx} className="space-y-2 p-3 bg-white border border-[#E5EAF0] rounded-lg">
                        <div className="flex items-center gap-2">
                          <input
                            type="text"
                            value={sec.heading}
                            onChange={(e) => {
                              const next = [...blogForm.sections];
                              next[idx] = { ...sec, heading: e.target.value };
                              setBlogForm({ ...blogForm, sections: next });
                            }}
                            placeholder="Tiêu đề mục"
                            className="flex-1 h-9 px-2.5 text-xs font-semibold bg-[#F7F9FB] border border-[#D4DDE7] rounded-md"
                          />
                          {blogForm.sections.length > 1 && (
                            <button
                              type="button"
                              onClick={() =>
                                setBlogForm({
                                  ...blogForm,
                                  sections: blogForm.sections.filter((_, i) => i !== idx),
                                })
                              }
                              className="p-1.5 text-[#5C6F87] hover:text-red-700 cursor-pointer"
                              aria-label="Xóa đoạn"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                        <textarea
                          rows={3}
                          value={sec.content}
                          onChange={(e) => {
                            const next = [...blogForm.sections];
                            next[idx] = { ...sec, content: e.target.value };
                            setBlogForm({ ...blogForm, sections: next });
                          }}
                          placeholder="Nội dung chi tiết..."
                          className="w-full p-2.5 text-xs bg-[#F7F9FB] border border-[#D4DDE7] rounded-md"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Form Actions */}
              <div className="pt-4 border-t border-[#E5EAF0] flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setEditingId(null)}
                  className="px-4 py-2.5 text-sm font-semibold text-[#334863] bg-[#F7F9FB] hover:bg-[#EDF2F7] border border-[#E5EAF0] rounded-lg cursor-pointer"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-[#0F223D] bg-[#F5A600] hover:bg-[#DE9500] disabled:opacity-60 rounded-lg cursor-pointer"
                >
                  <Save className="w-4 h-4" aria-hidden="true" />
                  <span>{saving ? 'Đang lưu...' : 'Lưu thay đổi'}</span>
                </button>
              </div>
            </form>
          ) : (
            /* ===================== LIST & SETTINGS VIEWS ===================== */
            <div className="space-y-4">
              {activeTab !== 'leads' && activeTab !== 'contact' && (
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#E5EAF0]">
                  <div>
                    <h3 className="font-display font-bold text-base sm:text-lg text-[#0F223D]">
                      {ADMIN_TABS.find((t) => t.id === activeTab)?.label}
                    </h3>
                    <p className="text-xs text-[#5C6F87] tabular-nums">
                      Hiện có {tabCount[activeTab] ?? 0} mục trong danh sách
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => startCreate(activeTab)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-bold text-[#0F223D] bg-[#F5A600] hover:bg-[#DE9500] rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" aria-hidden="true" />
                    <span>Thêm mới</span>
                  </button>
                </div>
              )}

              {activeTab === 'leads' && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {[
                        { value: 'all' as const, label: `Tất cả (${leads.length})` },
                        ...LEAD_STATUS_OPTIONS.map((opt) => ({
                          value: opt.value,
                          label: `${opt.label} (${leads.filter((l) => l.status === opt.value).length})`,
                        })),
                      ].map((tab) => (
                        <button
                          key={tab.value}
                          type="button"
                          onClick={() => {
                            setLeadFilter(tab.value);
                            setAdminPage(1);
                          }}
                          className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                            leadFilter === tab.value
                              ? 'bg-[#0F223D] text-white'
                              : 'bg-[#F7F9FB] text-[#334863] hover:bg-[#EDF2F7]'
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {leadsLoading && leads.length === 0 ? (
                    <p className="text-sm text-[#5C6F87] py-10 text-center">
                      Đang tải danh sách yêu cầu báo giá...
                    </p>
                  ) : filteredLeads.length === 0 ? (
                    <div className="py-12 text-center border border-dashed border-[#D4DDE7] rounded-xl bg-[#FAFBFD]">
                      <Inbox className="w-8 h-8 text-[#94A3B8] mx-auto mb-2" aria-hidden="true" />
                      <p className="font-display font-bold text-sm text-[#0F223D]">
                        Chưa có yêu cầu báo giá nào
                      </p>
                      <p className="text-xs text-[#5C6F87] mt-1">
                        Khi khách hàng gửi nhận báo giá, liên hệ hoặc đặt hàng trên web, thông tin sẽ tự động
                        hiển thị tại đây để bạn tư vấn.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {pagedLeads.slice.map((lead) => {
                        const createdLabel = (() => {
                          const d = new Date(lead.createdAt);
                          return Number.isNaN(d.getTime())
                            ? lead.createdAt
                            : d.toLocaleString('vi-VN', {
                                hour: '2-digit',
                                minute: '2-digit',
                                day: '2-digit',
                                month: '2-digit',
                                year: 'numeric',
                              });
                        })();
                        const draftNote = leadNotes[lead.id] ?? lead.adminNote ?? '';

                        return (
                          <div
                            key={lead.id}
                            className={`p-4 sm:p-5 rounded-xl border bg-white space-y-3 ${
                              lead.status === 'new'
                                ? 'border-[#F5A600] ring-1 ring-[#F5A600]/25'
                                : 'border-[#E5EAF0]'
                            }`}
                          >
                            <div className="flex flex-wrap items-start justify-between gap-3">
                              <div>
                                <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C6F87]">
                                  <span className="font-bold text-[#D48D00]">
                                    {LEAD_SOURCE_LABELS[lead.source]}
                                  </span>
                                  <span>·</span>
                                  <span className="tabular-nums">{createdLabel}</span>
                                  {lead.roofType && (
                                    <>
                                      <span>·</span>
                                      <span>{lead.roofType}</span>
                                    </>
                                  )}
                                </div>
                                <h4 className="font-display font-bold text-base text-[#0F223D] mt-1">
                                  {lead.customerName}{' '}
                                  <span className="font-mono text-sm font-semibold text-[#334863] tabular-nums">
                                    · {lead.phone}
                                  </span>
                                </h4>
                                {lead.city && (
                                  <p className="text-xs text-[#5C6F87] mt-0.5">Khu vực: {lead.city}</p>
                                )}
                              </div>

                              <div className="flex flex-wrap items-center gap-2">
                                <a
                                  href={buildZaloUrl(lead.phone)}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-white bg-[#0068FF] hover:bg-[#0055D4] rounded-lg"
                                >
                                  <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                                  <span>Nhắn Zalo</span>
                                </a>
                                <a
                                  href={buildTelUrl(lead.phone)}
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0F223D] bg-[#F7F9FB] hover:bg-[#FFF8E6] border border-[#E5EAF0] rounded-lg"
                                >
                                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                                  <span>Gọi ngay</span>
                                </a>
                              </div>
                            </div>

                            <div className="p-3 rounded-lg bg-[#FAFBFD] border border-[#E5EAF0] text-xs space-y-1">
                              <p className="font-bold text-[#0F223D]">{lead.title}</p>
                              {lead.subtitle && <p className="text-[#5C6F87]">{lead.subtitle}</p>}
                              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-[#334863] tabular-nums">
                                {lead.monthlyBillVnd ? (
                                  <span>
                                    Hóa đơn: <strong>{formatVnd(lead.monthlyBillVnd)} đ/tháng</strong>
                                  </span>
                                ) : null}
                                {lead.requiredKwp ? (
                                  <span>
                                    Công suất:{' '}
                                    <strong>
                                      {formatNumber(lead.requiredKwp, 2)} kWp
                                      {lead.installedKwp ? ` (lắp ${lead.installedKwp} kWp)` : ''}
                                    </strong>
                                  </span>
                                ) : null}
                                {lead.estimatedPriceVnd ? (
                                  <span>
                                    Dự toán / Tổng:{' '}
                                    <strong className="text-[#0F223D]">
                                      {formatVnd(lead.estimatedPriceVnd)} VNĐ
                                    </strong>
                                  </span>
                                ) : null}
                              </div>
                              {lead.recommendedEquipment && (
                                <p className="text-[#334863]">
                                  <strong className="text-[#0F223D]">Thiết bị / Sản phẩm:</strong>{' '}
                                  {lead.recommendedEquipment}
                                </p>
                              )}
                              {lead.message && (
                                <p className="text-[#334863]">
                                  <strong className="text-[#0F223D]">Ghi chú khách hàng:</strong>{' '}
                                  {lead.message}
                                </p>
                              )}
                            </div>

                            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-1">
                              <select
                                value={lead.status}
                                onChange={(e) =>
                                  void handleUpdateLead(
                                    lead.id,
                                    e.target.value as LeadStatus,
                                    draftNote
                                  )
                                }
                                aria-label="Trạng thái tư vấn"
                                className="h-9 px-2.5 text-xs font-semibold text-[#0F223D] bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg outline-none focus:border-[#F5A600]"
                              >
                                {LEAD_STATUS_OPTIONS.map((opt) => (
                                  <option key={opt.value} value={opt.value}>
                                    {opt.label}
                                  </option>
                                ))}
                              </select>

                              <input
                                type="text"
                                value={draftNote}
                                onChange={(e) =>
                                  setLeadNotes((prev) => ({ ...prev, [lead.id]: e.target.value }))
                                }
                                placeholder="Ghi chú tư vấn nội bộ (VD: Đã hẹn khảo sát thứ 5)..."
                                className="flex-1 h-9 px-3 text-xs text-[#0F223D] bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg focus:bg-white focus:border-[#F5A600] outline-none"
                              />

                              <div className="flex items-center gap-2 shrink-0">
                                <button
                                  type="button"
                                  disabled={saving}
                                  onClick={() => void handleUpdateLead(lead.id, lead.status, draftNote)}
                                  className="inline-flex items-center gap-1 px-3 h-9 text-xs font-bold text-[#0F223D] bg-[#F5A600] hover:bg-[#DE9500] rounded-lg cursor-pointer"
                                >
                                  <Save className="w-3.5 h-3.5" aria-hidden="true" />
                                  <span>Lưu ghi chú</span>
                                </button>

                                {confirmDeleteId === lead.id ? (
                                  <div className="flex items-center gap-1.5">
                                    <button
                                      type="button"
                                      onClick={() => void handleDeleteLead(lead.id)}
                                      className="px-2.5 h-9 text-xs font-bold text-white bg-red-600 hover:bg-red-700 rounded-lg cursor-pointer"
                                    >
                                      Xóa ngay
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => setConfirmDeleteId(null)}
                                      className="px-2 h-9 text-xs text-[#334863] bg-[#F7F9FB] rounded-lg cursor-pointer"
                                    >
                                      Hủy
                                    </button>
                                  </div>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() => setConfirmDeleteId(lead.id)}
                                    className="h-9 px-2.5 inline-flex items-center justify-center text-red-700 bg-red-50 hover:bg-red-100 border border-red-200 rounded-lg cursor-pointer"
                                    aria-label="Xóa yêu cầu báo giá"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                      <PaginationBar
                        currentPage={pagedLeads.safePage}
                        totalItems={filteredLeads.length}
                        pageSize={ADMIN_ITEMS_PER_PAGE}
                        itemLabel="yêu cầu"
                        onPageChange={setAdminPage}
                        compact
                      />
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'contact' && (
                <form onSubmit={handleSaveContactInfo} className="max-w-3xl mx-auto space-y-5">
                  <div className="pb-3 border-b border-[#E5EAF0]">
                    <h3 className="font-display font-bold text-lg text-[#0F223D]">
                      Cài đặt thông tin liên hệ &amp; Nút Zalo nhanh
                    </h3>
                    <p className="text-xs text-[#5C6F87] mt-1">
                      Mọi thay đổi được đồng bộ ngay lên trang Liên hệ, chân trang và nút Chat Zalo nổi
                      trên toàn bộ website.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-[#F0F7FF] border border-[#BFDBFE] flex flex-wrap items-center justify-between gap-3">
                    <div className="text-xs text-[#0F223D]">
                      <p className="font-bold">Liên kết Zalo nhanh hiện tại</p>
                      <p className="font-mono text-[#0068FF] mt-0.5">
                        {buildZaloUrl(contactForm.zaloPhone)}
                      </p>
                    </div>
                    <a
                      href={buildZaloUrl(contactForm.zaloPhone)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-white bg-[#0068FF] hover:bg-[#0055D4] rounded-lg"
                    >
                      <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Mở thử Zalo</span>
                    </a>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#0F223D] mb-1">
                        Số điện thoại Zalo (nút liên hệ nhanh) *
                      </label>
                      <input
                        type="tel"
                        required
                        value={contactForm.zaloPhone}
                        onChange={(e) => setContactForm({ ...contactForm, zaloPhone: e.target.value })}
                        placeholder="0908686999"
                        className="w-full h-10 px-3 text-sm bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg focus:bg-white focus:border-[#F5A600] outline-none tabular-nums"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#0F223D] mb-1">
                        Chữ hiển thị trên nút Zalo nhanh
                      </label>
                      <input
                        type="text"
                        value={contactForm.zaloButtonLabel}
                        onChange={(e) =>
                          setContactForm({ ...contactForm, zaloButtonLabel: e.target.value })
                        }
                        placeholder="Chat Zalo"
                        className="w-full h-10 px-3 text-sm bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg focus:bg-white focus:border-[#F5A600] outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#0F223D] mb-1">
                        Số Hotline hiển thị *
                      </label>
                      <input
                        type="text"
                        required
                        value={contactForm.hotline}
                        onChange={(e) => setContactForm({ ...contactForm, hotline: e.target.value })}
                        placeholder="0908 686 999"
                        className="w-full h-10 px-3 text-sm bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg focus:bg-white focus:border-[#F5A600] outline-none tabular-nums"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#0F223D] mb-1">
                        Giờ làm việc
                      </label>
                      <input
                        type="text"
                        value={contactForm.workingHours}
                        onChange={(e) =>
                          setContactForm({ ...contactForm, workingHours: e.target.value })
                        }
                        placeholder="8:00 – 20:00 mỗi ngày"
                        className="w-full h-10 px-3 text-sm bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg focus:bg-white focus:border-[#F5A600] outline-none"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-[#0F223D] mb-1">
                        Email liên hệ
                      </label>
                      <input
                        type="email"
                        value={contactForm.email}
                        onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                        placeholder="cskh@anvuisolar.vn"
                        className="w-full h-10 px-3 text-sm bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg focus:bg-white focus:border-[#F5A600] outline-none"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-[#0F223D] mb-1">
                        Địa chỉ trụ sở chính (trang Liên hệ)
                      </label>
                      <input
                        type="text"
                        value={contactForm.addressMain}
                        onChange={(e) => setContactForm({ ...contactForm, addressMain: e.target.value })}
                        className="w-full h-10 px-3 text-sm bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg focus:bg-white focus:border-[#F5A600] outline-none"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-[#0F223D] mb-1">
                        Địa chỉ chi nhánh (tùy chọn)
                      </label>
                      <input
                        type="text"
                        value={contactForm.addressBranch}
                        onChange={(e) =>
                          setContactForm({ ...contactForm, addressBranch: e.target.value })
                        }
                        className="w-full h-10 px-3 text-sm bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg focus:bg-white focus:border-[#F5A600] outline-none"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-[#0F223D] mb-1">
                        Địa chỉ tóm tắt ở chân trang (Footer)
                      </label>
                      <input
                        type="text"
                        value={contactForm.footerAddress}
                        onChange={(e) =>
                          setContactForm({ ...contactForm, footerAddress: e.target.value })
                        }
                        className="w-full h-10 px-3 text-sm bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg focus:bg-white focus:border-[#F5A600] outline-none"
                      />
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#E5EAF0] flex justify-end">
                    <button
                      type="submit"
                      disabled={saving}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-[#0F223D] bg-[#F5A600] hover:bg-[#DE9500] disabled:opacity-60 rounded-lg cursor-pointer"
                    >
                      <Save className="w-4 h-4" aria-hidden="true" />
                      <span>{saving ? 'Đang lưu...' : 'Lưu thông tin liên hệ'}</span>
                    </button>
                  </div>
                </form>
              )}

              {activeTab === 'categories' && (
                <>
                  {pagedCategories.slice.map((item) => {
                    const productCount = cmsData.products.filter((p) => p.category === item.id).length;
                    return (
                      <div
                        key={item.id}
                        className="p-4 rounded-xl border border-[#E5EAF0] hover:border-[#CBD5E1] flex flex-wrap items-center justify-between gap-4 bg-white"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C6F87]">
                            <span className="font-mono text-[#D48D00]">{item.id}</span>
                            <span>·</span>
                            <span className="tabular-nums">{productCount} sản phẩm</span>
                            <span>·</span>
                            <span className="tabular-nums">{item.brands.length} hãng</span>
                          </div>
                          <h4 className="font-display font-bold text-sm sm:text-base text-[#0F223D] mt-0.5">
                            {item.label}
                          </h4>
                          {item.description && (
                            <p className="text-xs text-[#5C6F87] mt-0.5">{item.description}</p>
                          )}
                          <p className="text-xs text-[#334863] mt-1.5">
                            <span className="font-semibold text-[#0F223D]">Các hãng: </span>
                            {item.brands.length > 0 ? item.brands.join(' · ') : 'Chưa khai báo hãng'}
                          </p>
                        </div>
                        <ItemActionButtons
                          id={item.id}
                          confirmDeleteId={confirmDeleteId}
                          disableDelete={cmsData.categories.length <= 1}
                          onEdit={() => startEditCategory(item)}
                          onAskDelete={() => setConfirmDeleteId(item.id)}
                          onCancelDelete={() => setConfirmDeleteId(null)}
                          onConfirmDelete={() => handleDeleteItem(item.id)}
                        />
                      </div>
                    );
                  })}
                  <PaginationBar
                    currentPage={pagedCategories.safePage}
                    totalItems={cmsData.categories.length}
                    pageSize={ADMIN_ITEMS_PER_PAGE}
                    itemLabel="loại sản phẩm"
                    onPageChange={setAdminPage}
                    compact
                  />
                </>
              )}

              {activeTab === 'products' && (
                <>
                  <div className="flex flex-wrap items-center gap-3 pb-2">
                    <input
                      type="search"
                      value={adminProductQuery}
                      onChange={(e) => {
                        setAdminProductQuery(e.target.value);
                        setAdminPage(1);
                      }}
                      placeholder="Tìm theo tên, mã SKU hoặc hãng..."
                      className="flex-1 min-w-[220px] h-10 px-3.5 text-sm bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg focus:bg-white focus:border-[#F5A600] outline-none"
                    />
                    <select
                      value={adminProductCategory}
                      onChange={(e) => {
                        setAdminProductCategory(e.target.value);
                        setAdminPage(1);
                      }}
                      className="h-10 px-3 text-sm bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg focus:bg-white focus:border-[#F5A600] outline-none"
                    >
                      <option value="all">Tất cả loại ({cmsData.products.length})</option>
                      {cmsData.categories.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                          {cat.label} ({cmsData.products.filter((p) => p.category === cat.id).length})
                        </option>
                      ))}
                    </select>
                  </div>

                  {pagedProducts.slice.map((item) => {
                    const basePrice = item.variants[0]?.priceVnd || 0;
                    return (
                      <div
                        key={item.id}
                        className="p-4 rounded-xl border border-[#E5EAF0] hover:border-[#CBD5E1] flex flex-wrap items-center justify-between gap-4 bg-white"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C6F87]">
                            <span className="font-semibold text-[#D48D00]">{item.brand}</span>
                            <span>·</span>
                            <span>{item.categoryLabel}</span>
                            <span>·</span>
                            <span className="font-mono">{item.sku}</span>
                          </div>
                          <h4 className="font-display font-bold text-sm sm:text-base text-[#0F223D] mt-0.5">
                            {item.name}
                          </h4>
                          <p className="text-xs text-[#5C6F87] mt-0.5 tabular-nums">
                            {basePrice > 0 ? `Giá từ ${formatVnd(basePrice)} đ` : 'Liên hệ báo giá'} ·{' '}
                            {item.variants.length} phiên bản
                          </p>
                        </div>
                        <ItemActionButtons
                          id={item.id}
                          confirmDeleteId={confirmDeleteId}
                          onEdit={() => startEditProduct(item)}
                          onAskDelete={() => setConfirmDeleteId(item.id)}
                          onCancelDelete={() => setConfirmDeleteId(null)}
                          onConfirmDelete={() => handleDeleteItem(item.id)}
                        />
                      </div>
                    );
                  })}
                  <PaginationBar
                    currentPage={pagedProducts.safePage}
                    totalItems={filteredAdminProducts.length}
                    pageSize={ADMIN_ITEMS_PER_PAGE}
                    itemLabel="sản phẩm"
                    onPageChange={setAdminPage}
                    compact
                  />
                </>
              )}

              {activeTab === 'packages' && (
                <>
                  {pagedPackages.slice.map((item) => (
                    <div
                      key={item.id}
                      className="p-4 rounded-xl border border-[#E5EAF0] hover:border-[#CBD5E1] flex flex-wrap items-center justify-between gap-4 bg-white"
                    >
                      <div>
                        <div className="flex items-center gap-2 text-xs text-[#5C6F87]">
                          <span className="font-semibold text-[#D48D00]">{item.systemTypeLabel}</span>
                          <span>·</span>
                          <span className="tabular-nums">{item.capacityKwp} kWp</span>
                          <span>·</span>
                          <span>{item.monthlyBillRange}</span>
                        </div>
                        <h4 className="font-display font-bold text-sm sm:text-base text-[#0F223D] mt-0.5">
                          {item.name}
                        </h4>
                        <p className="text-xs text-[#5C6F87] mt-0.5 tabular-nums">
                          {formatVnd(item.priceVnd)} đ · {item.inverterModel}
                        </p>
                      </div>
                      <ItemActionButtons
                        id={item.id}
                        confirmDeleteId={confirmDeleteId}
                        onEdit={() => startEditPackage(item)}
                        onAskDelete={() => setConfirmDeleteId(item.id)}
                        onCancelDelete={() => setConfirmDeleteId(null)}
                        onConfirmDelete={() => handleDeleteItem(item.id)}
                      />
                    </div>
                  ))}
                  <PaginationBar
                    currentPage={pagedPackages.safePage}
                    totalItems={cmsData.packages.length}
                    pageSize={ADMIN_ITEMS_PER_PAGE}
                    itemLabel="gói lắp đặt"
                    onPageChange={setAdminPage}
                    compact
                  />
                </>
              )}

              {activeTab === 'pumps' && (
                <>
                  {pagedPumps.slice.map((item) => (
                    <div
                      key={item.id}
                      className="p-4 rounded-xl border border-[#E5EAF0] hover:border-[#CBD5E1] flex flex-wrap items-center justify-between gap-4 bg-white"
                    >
                      <div>
                        <div className="flex items-center gap-2 text-xs text-[#5C6F87]">
                          <span className="font-semibold text-[#D48D00]">{item.powerHp}</span>
                          <span>·</span>
                          <span>{item.dailyWaterFlow}</span>
                          <span>·</span>
                          <span>{item.maxHead}</span>
                        </div>
                        <h4 className="font-display font-bold text-sm sm:text-base text-[#0F223D] mt-0.5">
                          {item.name}
                        </h4>
                        <p className="text-xs text-[#5C6F87] mt-0.5 tabular-nums">
                          {formatVnd(item.priceVnd)} đ · {item.panelCapacity}
                        </p>
                      </div>
                      <ItemActionButtons
                        id={item.id}
                        confirmDeleteId={confirmDeleteId}
                        onEdit={() => startEditPump(item)}
                        onAskDelete={() => setConfirmDeleteId(item.id)}
                        onCancelDelete={() => setConfirmDeleteId(null)}
                        onConfirmDelete={() => handleDeleteItem(item.id)}
                      />
                    </div>
                  ))}
                  <PaginationBar
                    currentPage={pagedPumps.safePage}
                    totalItems={cmsData.pumps.length}
                    pageSize={ADMIN_ITEMS_PER_PAGE}
                    itemLabel="hệ Solar Pump"
                    onPageChange={setAdminPage}
                    compact
                  />
                </>
              )}

              {activeTab === 'projects' && (
                <>
                  {pagedProjects.slice.map((item) => (
                    <div
                      key={item.id}
                      className="p-4 rounded-xl border border-[#E5EAF0] hover:border-[#CBD5E1] flex flex-wrap items-center justify-between gap-4 bg-white"
                    >
                      <div>
                        <div className="flex items-center gap-2 text-xs text-[#5C6F87]">
                          <span className="font-semibold text-[#D48D00]">{item.categoryLabel}</span>
                          <span>·</span>
                          <span>{item.location}</span>
                          <span>·</span>
                          <span>{item.capacityKwp}</span>
                        </div>
                        <h4 className="font-display font-bold text-sm sm:text-base text-[#0F223D] mt-0.5">
                          {item.title}
                        </h4>
                        <p className="text-xs text-[#5C6F87] mt-0.5 tabular-nums">
                          {item.beforeBill} → {item.afterBill}
                        </p>
                      </div>
                      <ItemActionButtons
                        id={item.id}
                        confirmDeleteId={confirmDeleteId}
                        onEdit={() => startEditProject(item)}
                        onAskDelete={() => setConfirmDeleteId(item.id)}
                        onCancelDelete={() => setConfirmDeleteId(null)}
                        onConfirmDelete={() => handleDeleteItem(item.id)}
                      />
                    </div>
                  ))}
                  <PaginationBar
                    currentPage={pagedProjects.safePage}
                    totalItems={cmsData.projects.length}
                    pageSize={ADMIN_ITEMS_PER_PAGE}
                    itemLabel="dự án"
                    onPageChange={setAdminPage}
                    compact
                  />
                </>
              )}

              {activeTab === 'blogs' && (
                <>
                  {pagedBlogs.slice.map((item) => (
                    <div
                      key={item.id}
                      className="p-4 rounded-xl border border-[#E5EAF0] hover:border-[#CBD5E1] flex flex-wrap items-center justify-between gap-4 bg-white"
                    >
                      <div>
                        <div className="flex items-center gap-2 text-xs text-[#5C6F87]">
                          <span className="font-semibold text-[#D48D00]">{item.categoryLabel}</span>
                          <span>·</span>
                          <span>{item.publishedAt}</span>
                          <span>·</span>
                          <span>{item.readTime}</span>
                        </div>
                        <h4 className="font-display font-bold text-sm sm:text-base text-[#0F223D] mt-0.5">
                          {item.title}
                        </h4>
                        <p className="text-xs text-[#5C6F87] mt-0.5 line-clamp-1">{item.excerpt}</p>
                      </div>
                      <ItemActionButtons
                        id={item.id}
                        confirmDeleteId={confirmDeleteId}
                        onEdit={() => startEditBlog(item)}
                        onAskDelete={() => setConfirmDeleteId(item.id)}
                        onCancelDelete={() => setConfirmDeleteId(null)}
                        onConfirmDelete={() => handleDeleteItem(item.id)}
                      />
                    </div>
                  ))}
                  <PaginationBar
                    currentPage={pagedBlogs.safePage}
                    totalItems={cmsData.blogs.length}
                    pageSize={ADMIN_ITEMS_PER_PAGE}
                    itemLabel="bài viết"
                    onPageChange={setAdminPage}
                    compact
                  />
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ItemActionButtons({
  id,
  confirmDeleteId,
  disableDelete = false,
  onEdit,
  onAskDelete,
  onCancelDelete,
  onConfirmDelete,
}: {
  id: string;
  confirmDeleteId: string | null;
  disableDelete?: boolean;
  onEdit: () => void;
  onAskDelete: () => void;
  onCancelDelete: () => void;
  onConfirmDelete: () => void;
}) {
  if (confirmDeleteId === id) {
    return (
      <div className="flex items-center gap-2 shrink-0">
        <span className="text-xs font-semibold text-red-700">Xác nhận xóa?</span>
        <button
          type="button"
          onClick={onConfirmDelete}
          className="px-3 py-1.5 text-xs font-bold text-white bg-red-600 hover:bg-red-700 rounded-lg cursor-pointer"
        >
          Xóa ngay
        </button>
        <button
          type="button"
          onClick={onCancelDelete}
          className="px-2.5 py-1.5 text-xs font-medium text-[#334863] bg-[#F7F9FB] hover:bg-[#EDF2F7] rounded-lg cursor-pointer"
        >
          Hủy
        </button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2 shrink-0">
      <button
        type="button"
        onClick={onEdit}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0F223D] bg-[#F7F9FB] hover:bg-[#FFF8E6] border border-[#E5EAF0] rounded-lg cursor-pointer"
      >
        <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
        <span>Sửa</span>
      </button>
      <button
        type="button"
        disabled={disableDelete}
        onClick={onAskDelete}
        title={disableDelete ? 'Cần giữ lại ít nhất 1 loại sản phẩm' : undefined}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-red-700 bg-red-50 hover:bg-red-100 border border-red-200 rounded-lg cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
      >
        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
        <span>Xóa</span>
      </button>
    </div>
  );
}
