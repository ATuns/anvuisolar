import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { AdminModal, CmsDataState } from './components/AdminModal';
import { CartDrawer, CartItem } from './components/CartDrawer';
import { CostEstimator } from './components/CostEstimator';
import { FloatingZaloButton } from './components/FloatingZaloButton';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import {
  AdminLaunchAction,
  AdminTab,
  EditableCollectionTab,
  StorefrontAdminActions,
  StorefrontAdminBar,
} from './components/InlineAdminControls';
import { PackagesAndProof } from './components/PackagesAndProof';
import { ProductCatalog } from './components/ProductCatalog';
import { ProductDetailPage } from './components/ProductDetailPage';
import { QuoteContext, QuoteModal } from './components/QuoteModal';
import {
  AboutPage,
  BlogPage,
  ContactPage,
  PageBreadcrumb,
  ProjectsPage,
  SolarPumpPage,
  TurnkeyPage,
} from './components/SubPages';
import {
  BLOG_POSTS,
  COMPLETED_PROJECTS,
  DEFAULT_CONTACT_INFO,
  SOLAR_PUMP_SYSTEMS,
  SolarPumpSystem,
} from './data/pagesData';
import {
  PRODUCT_CATEGORY_TREE,
  ProductCategory,
  ProductVariant,
  SOLAX_PRODUCTS,
  SolarEstimateResult,
  SolarProduct,
  TURNKEY_PACKAGES,
  TurnkeyPackage,
  formatVnd,
} from './data/solarData';
import {
  buildProductDetailUrl,
  buildProductPageUrl,
  isProductDetailPath,
  isProductsPath,
  parseProductDetailRoute,
  parseProductsRoute,
  useRouter,
} from './utils/router';

export default function App() {
  const { pathname, search, navigate } = useRouter();
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [quoteContext, setQuoteContext] = useState<QuoteContext | null>(null);
  const [toast, setToast] = useState<{ message: string; showCartLink?: boolean } | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('all');
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const [productPage, setProductPage] = useState<number>(1);

  // Live CMS state (initialized with defaults, immediately synced with /api/cms & Upstash Redis on Vercel)
  const [cmsData, setCmsData] = useState<CmsDataState>({
    categories: PRODUCT_CATEGORY_TREE,
    products: SOLAX_PRODUCTS,
    packages: TURNKEY_PACKAGES,
    pumps: SOLAR_PUMP_SYSTEMS,
    projects: COMPLETED_PROJECTS,
    blogs: BLOG_POSTS,
    contactInfo: DEFAULT_CONTACT_INFO,
  });

  // Hidden Admin Modal + in-memory Bearer token session (never stored in localStorage)
  const [adminOpen, setAdminOpen] = useState(false);
  const [adminToken, setAdminToken] = useState<string | null>(null);
  const [adminUsername, setAdminUsername] = useState<string | null>(null);
  const [adminLaunchAction, setAdminLaunchAction] = useState<AdminLaunchAction | null>(null);

  const pressedKeysRef = useRef<Set<string>>(new Set());
  const ctrlXTimestampRef = useRef<number>(0);
  const lastCmsSyncRef = useRef<number>(0);

  const loadCmsData = useCallback(async () => {
    try {
      const res = await fetch('/api/cms', { cache: 'no-store' });
      if (!res.ok) return;
      const data = (await res.json()) as CmsDataState | null;
      if (!data) return;
      lastCmsSyncRef.current = Date.now();
      setCmsData({
        categories:
          Array.isArray(data.categories) && data.categories.length > 0
            ? data.categories
            : PRODUCT_CATEGORY_TREE,
        products: Array.isArray(data.products) ? data.products : SOLAX_PRODUCTS,
        packages: Array.isArray(data.packages) ? data.packages : TURNKEY_PACKAGES,
        pumps: Array.isArray(data.pumps) ? data.pumps : SOLAR_PUMP_SYSTEMS,
        projects: Array.isArray(data.projects) ? data.projects : COMPLETED_PROJECTS,
        blogs: Array.isArray(data.blogs) ? data.blogs : BLOG_POSTS,
        contactInfo:
          data.contactInfo && typeof data.contactInfo === 'object'
            ? { ...DEFAULT_CONTACT_INFO, ...data.contactInfo }
            : DEFAULT_CONTACT_INFO,
      });
    } catch {
      // Keep current state if offline
    }
  }, []);

  // Load persisted CMS data on mount & auto-refresh when returning to the tab
  useEffect(() => {
    void loadCmsData();

    const handleVisibilityOrFocus = () => {
      if (document.visibilityState === 'hidden') return;
      if (Date.now() - lastCmsSyncRef.current < 15_000) return;
      void loadCmsData();
    };

    window.addEventListener('focus', handleVisibilityOrFocus);
    document.addEventListener('visibilitychange', handleVisibilityOrFocus);
    return () => {
      window.removeEventListener('focus', handleVisibilityOrFocus);
      document.removeEventListener('visibilitychange', handleVisibilityOrFocus);
    };
  }, [loadCmsData]);

  // Hidden shortcut listener: "Ctrl + X + 1" (supports both simultaneous chord & Ctrl+X then 1)
  useEffect(() => {
    const isOneKey = (e: KeyboardEvent) =>
      e.code === 'Digit1' || e.code === 'Numpad1' || e.key === '1';
    const isXKey = (e: KeyboardEvent) =>
      e.code === 'KeyX' || e.key.toLowerCase() === 'x';

    const handleKeyDown = (e: KeyboardEvent) => {
      const code = e.code || e.key.toLowerCase();
      pressedKeysRef.current.add(code);

      const hasModifier = e.ctrlKey || e.metaKey;
      const target = e.target as HTMLElement | null;
      const inEditableField = Boolean(
        target &&
          (target.tagName === 'INPUT' ||
            target.tagName === 'TEXTAREA' ||
            target.tagName === 'SELECT' ||
            target.isContentEditable)
      );

      // Record Ctrl+X chord timestamp
      if (hasModifier && isXKey(e)) {
        ctrlXTimestampRef.current = Date.now();
        return;
      }

      // Trigger Case A: Simultaneous Ctrl + X + 1 held together
      const xHeld =
        pressedKeysRef.current.has('KeyX') || pressedKeysRef.current.has('x');
      const oneHeld =
        pressedKeysRef.current.has('Digit1') ||
        pressedKeysRef.current.has('Numpad1') ||
        pressedKeysRef.current.has('1');

      if (hasModifier && xHeld && oneHeld) {
        e.preventDefault();
        ctrlXTimestampRef.current = 0;
        setAdminOpen(true);
        return;
      }

      // Trigger Case B: Sequential Ctrl+X followed by pressing 1 within 1.5s
      if (
        !inEditableField &&
        isOneKey(e) &&
        Date.now() - ctrlXTimestampRef.current <= 1500
      ) {
        e.preventDefault();
        ctrlXTimestampRef.current = 0;
        setAdminOpen(true);
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      pressedKeysRef.current.delete(e.code || e.key.toLowerCase());
      if (e.key) pressedKeysRef.current.delete(e.key.toLowerCase());
    };

    const handleBlur = () => {
      pressedKeysRef.current.clear();
      ctrlXTimestampRef.current = 0;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('blur', handleBlur);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('blur', handleBlur);
    };
  }, []);

  const scrollToTopImmediate = useCallback(() => {
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, []);

  // Always jump to top of page immediately on any route or query change
  useEffect(() => {
    scrollToTopImmediate();
  }, [pathname, search, scrollToTopImmediate]);

  // Sync URL sub-pages (/san-pham/1, /san-pham?loai=...&hang=.../1) with catalog filters & page
  useEffect(() => {
    if (!isProductsPath(pathname)) return;
    const { loai, hang, page } = parseProductsRoute(pathname, search);
    if (loai && (loai === 'all' || cmsData.categories.some((c) => c.id === loai))) {
      setSelectedCategory(loai);
    } else if (!loai) {
      setSelectedCategory('all');
    }
    setSelectedBrand(hang || null);
    setProductPage(page);
  }, [pathname, search, cmsData.categories]);

  const showToast = useCallback((message: string, showCartLink = false) => {
    setToast({ message, showCartLink });
    window.setTimeout(() => {
      setToast((curr) => (curr?.message === message ? null : curr));
    }, 2800);
  }, []);

  const handleSelectProductFilter = useCallback(
    (category: ProductCategory, brand: string | null) => {
      setSelectedCategory(category);
      setSelectedBrand(brand);
      setProductPage(1);
      navigate(buildProductPageUrl(category, brand, 1));
      scrollToTopImmediate();
    },
    [navigate, scrollToTopImmediate]
  );

  const handleChangeCategoryInCatalog = useCallback(
    (category: ProductCategory) => {
      setSelectedCategory(category);
      setSelectedBrand(null);
      setProductPage(1);
      if (isProductsPath(pathname)) {
        navigate(buildProductPageUrl(category, null, 1));
        scrollToTopImmediate();
      }
    },
    [pathname, navigate, scrollToTopImmediate]
  );

  const handleChangeBrandInCatalog = useCallback(
    (brand: string | null) => {
      setSelectedBrand(brand);
      setProductPage(1);
      if (isProductsPath(pathname)) {
        navigate(buildProductPageUrl(selectedCategory, brand, 1));
        scrollToTopImmediate();
      }
    },
    [pathname, selectedCategory, navigate, scrollToTopImmediate]
  );

  const handleChangeProductPage = useCallback(
    (nextPage: number) => {
      const safePage = Math.max(1, Math.floor(nextPage));
      setProductPage(safePage);
      if (isProductsPath(pathname)) {
        navigate(buildProductPageUrl(selectedCategory, selectedBrand, safePage));
        scrollToTopImmediate();
      }
    },
    [pathname, selectedCategory, selectedBrand, navigate, scrollToTopImmediate]
  );

  const handleViewProductDetail = useCallback(
    (product: SolarProduct) => {
      navigate(buildProductDetailUrl(product.id));
      scrollToTopImmediate();
    },
    [navigate, scrollToTopImmediate]
  );



  const handleAdminAuthSuccess = useCallback((token: string, username: string) => {
    setAdminToken(token);
    setAdminUsername(username);
  }, []);

  const handleAdminLogout = useCallback(() => {
    setAdminToken(null);
    setAdminUsername(null);
    setAdminLaunchAction(null);
  }, []);

  const handleAdminLogoutWithServer = useCallback(async () => {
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
    handleAdminLogout();
    setAdminOpen(false);
    showToast('Đã đăng xuất chế độ quản trị');
  }, [adminToken, handleAdminLogout, showToast]);

  const handleStorefrontAdminDelete = useCallback(
    async (tab: EditableCollectionTab, itemId: string, itemLabel?: string) => {
      if (!adminToken) return;
      try {
        const res = await fetch(`/api/cms/${tab}/${encodeURIComponent(itemId)}`, {
          method: 'DELETE',
          headers: { Authorization: `Bearer ${adminToken}` },
        });
        const result = await res.json();
        if (!res.ok) {
          if (res.status === 401) {
            handleAdminLogout();
            showToast('Phiên đăng nhập Admin đã hết hạn, vui lòng đăng nhập lại');
            return;
          }
          showToast(result.error || 'Không thể xóa mục này');
          return;
        }
        if (result.data) {
          setCmsData(result.data);
        }
        showToast(itemLabel ? `Đã xóa "${itemLabel}"` : 'Đã xóa mục thành công');
      } catch {
        showToast('Lỗi kết nối máy chủ khi xóa dữ liệu');
      }
    },
    [adminToken, handleAdminLogout, showToast]
  );

  const storefrontAdminActions = useMemo<StorefrontAdminActions>(
    () => ({
      isAdmin: Boolean(adminToken),
      onCreate: (
        tab: EditableCollectionTab,
        presets?: { presetCategory?: string; presetBrand?: string }
      ) => {
        setAdminLaunchAction({
          type: 'create',
          tab,
          presetCategory: presets?.presetCategory,
          presetBrand: presets?.presetBrand,
        });
        setAdminOpen(true);
      },
      onEdit: (tab: EditableCollectionTab, itemId: string) => {
        setAdminLaunchAction({ type: 'edit', tab, itemId });
        setAdminOpen(true);
      },
      onDelete: handleStorefrontAdminDelete,
      onOpenTab: (tab: AdminTab) => {
        setAdminLaunchAction({ type: 'tab', tab });
        setAdminOpen(true);
      },
    }),
    [adminToken, handleStorefrontAdminDelete]
  );

  const addCartItem = useCallback(
    (newItem: Omit<CartItem, 'quantity'>, quantity = 1) => {
      setCartItems((prev) => {
        const existing = prev.find((item) => item.id === newItem.id);
        if (existing) {
          return prev.map((item) =>
            item.id === newItem.id ? { ...item, quantity: item.quantity + quantity } : item
          );
        }
        return [...prev, { ...newItem, quantity }];
      });
      showToast(`Đã thêm "${newItem.name}" vào giỏ hàng`, true);
    },
    [showToast]
  );

  const handleAddProductToCart = (
    product: SolarProduct,
    variant: ProductVariant,
    quantity: number
  ) => {
    addCartItem(
      {
        id: `${product.id}-${variant.id}`,
        name: product.name,
        variantLabel: `${product.brand} · ${variant.label}`,
        priceVnd: variant.priceVnd,
        categoryLabel: product.categoryLabel,
      },
      quantity
    );
  };

  const handleAddEstimatedSystemToCart = (
    estimate: SolarEstimateResult,
    systemType: 'storage' | 'no-storage'
  ) => {
    const isStorage = systemType === 'storage';
    addCartItem(
      {
        id: `est-${systemType}-${estimate.installedKwp}`,
        name: isStorage
          ? `Trọn bộ Hybrid Lưu trữ ${estimate.installedKwp} kWp`
          : `Trọn bộ Hòa lưới bám tải ${estimate.installedKwp} kWp`,
        variantLabel: isStorage
          ? `${estimate.recommendedHybridInverter} + ${estimate.recommendedBatteryKwh}`
          : `${estimate.recommendedOnGridInverter} · ${estimate.panelCount} tấm 600Wp`,
        priceVnd: isStorage ? estimate.storageCostVnd : estimate.noStorageCostVnd,
        categoryLabel: isStorage ? 'Gói dự toán · Hệ lưu trữ' : 'Gói dự toán · Không lưu trữ',
      },
      1
    );
  };

  const handleAddPackageToCart = (pkg: TurnkeyPackage) => {
    addCartItem(
      {
        id: pkg.id,
        name: `${pkg.name} (${pkg.capacityKwp} kWp)`,
        variantLabel: `${pkg.inverterModel} · ${pkg.panelSpec}`,
        priceVnd: pkg.priceVnd,
        categoryLabel: pkg.systemTypeLabel,
      },
      1
    );
  };

  const handleAddPumpToCart = (pump: SolarPumpSystem) => {
    addCartItem(
      {
        id: pump.id,
        name: pump.name,
        variantLabel: `${pump.panelCapacity} · ${pump.dailyWaterFlow}`,
        priceVnd: pump.priceVnd,
        categoryLabel: 'Solar Pump',
      },
      1
    );
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCart = () => setCartItems([]);

  const handleOpenEstimateQuote = (
    estimate: SolarEstimateResult,
    systemType: 'storage' | 'no-storage',
    regionLabel: string
  ) => {
    const isStorage = systemType === 'storage';
    setQuoteContext({
      title: isStorage
        ? `Hệ có lưu trữ Hybrid ${estimate.installedKwp} kWp`
        : `Hệ không lưu trữ bám tải ${estimate.installedKwp} kWp`,
      subtitle: `Dự toán từ hóa đơn ${formatVnd(estimate.monthlyBillVnd)} đ/tháng · ${regionLabel}`,
      monthlyBillVnd: estimate.monthlyBillVnd,
      monthlyKwh: estimate.monthlyKwh,
      requiredKwp: estimate.requiredKwp,
      installedKwp: estimate.installedKwp,
      estimatedPriceVnd: isStorage ? estimate.storageCostVnd : estimate.noStorageCostVnd,
      recommendedEquipment: isStorage
        ? `${estimate.recommendedHybridInverter} + ${estimate.recommendedBatteryKwh} + ${estimate.panelCount} tấm 600Wp`
        : `${estimate.recommendedOnGridInverter} + ${estimate.panelCount} tấm 600Wp`,
    });
  };

  const handleOpenProductConsult = (product: SolarProduct, variant: ProductVariant) => {
    setQuoteContext({
      title: `${product.name} (${variant.label})`,
      subtitle: `Tư vấn sản phẩm ${product.brand} · Mã ${product.sku}`,
      estimatedPriceVnd: variant.priceVnd,
      recommendedEquipment: `${product.name} (${product.brand}) - ${variant.label}`,
    });
  };

  const handleOpenPackageConsult = (pkg: TurnkeyPackage) => {
    setQuoteContext({
      title: `${pkg.name} · ${pkg.capacityKwp} kWp`,
      subtitle: `${pkg.systemTypeLabel} · ${pkg.monthlyBillRange}`,
      installedKwp: pkg.capacityKwp,
      estimatedPriceVnd: pkg.priceVnd,
      recommendedEquipment: `${pkg.inverterModel} · ${pkg.batterySpec} · ${pkg.panelSpec}`,
    });
  };

  const handleOpenPumpConsult = (pump: SolarPumpSystem) => {
    setQuoteContext({
      title: pump.name,
      subtitle: `Giải pháp Solar Pump · ${pump.dailyWaterFlow}`,
      estimatedPriceVnd: pump.priceVnd,
      recommendedEquipment: `${pump.inverterSpec} · ${pump.panelSpec}`,
    });
  };

  const handleOpenQuickQuote = () => {
    setQuoteContext({
      title: 'Khảo sát mái nhà & Lập dự toán điện mặt trời miễn phí',
      subtitle: 'Tư vấn trực tiếp bởi kỹ sư AN VUI SOLAR',
    });
  };

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const renderPage = () => {
    if (isProductDetailPath(pathname)) {
      const detailProductId = parseProductDetailRoute(pathname);
      const matchedProduct =
        cmsData.products.find(
          (p) => p.id === detailProductId || p.sku.toLowerCase() === detailProductId?.toLowerCase()
        ) ?? null;

      return (
        <ProductDetailPage
          product={matchedProduct}
          products={cmsData.products}
          categories={cmsData.categories}
          onNavigate={navigate}
          onSelectCategoryBrand={handleSelectProductFilter}
          onViewProductDetail={handleViewProductDetail}
          onAddToCart={handleAddProductToCart}
          onRequestProductConsult={handleOpenProductConsult}
          adminActions={storefrontAdminActions}
        />
      );
    }

    if (isProductsPath(pathname)) {
      return (
        <div>
          <PageBreadcrumb current="Sản phẩm" onNavigate={navigate} />
          <ProductCatalog
            products={cmsData.products}
            categories={cmsData.categories}
            activeCategory={selectedCategory}
            activeBrand={selectedBrand}
            currentPage={productPage}
            onChangeCategory={handleChangeCategoryInCatalog}
            onChangeBrand={handleChangeBrandInCatalog}
            onChangePage={handleChangeProductPage}
            onAddToCart={handleAddProductToCart}
            onRequestProductConsult={handleOpenProductConsult}
            onViewProductDetail={handleViewProductDetail}
            adminActions={storefrontAdminActions}
          />
        </div>
      );
    }

    switch (pathname) {
      case '/du-toan-chi-phi':
        return (
          <div>
            <PageBreadcrumb current="Dự toán chi phí" onNavigate={navigate} />
            <CostEstimator
              onRequestQuote={handleOpenEstimateQuote}
              onAddEstimatedSystemToCart={handleAddEstimatedSystemToCart}
            />
          </div>
        );

      case '/gioi-thieu':
        return <AboutPage onNavigate={navigate} onOpenQuickQuote={handleOpenQuickQuote} />;

      case '/lap-dat-tron-goi':
        return (
          <TurnkeyPage
            packages={cmsData.packages}
            onNavigate={navigate}
            onAddPackageToCart={handleAddPackageToCart}
            onConsultPackage={handleOpenPackageConsult}
            adminActions={storefrontAdminActions}
          />
        );

      case '/solar-pump':
        return (
          <SolarPumpPage
            pumps={cmsData.pumps}
            onNavigate={navigate}
            onAddPumpToCart={handleAddPumpToCart}
            onConsultPump={handleOpenPumpConsult}
            adminActions={storefrontAdminActions}
          />
        );

      case '/du-an':
        return (
          <ProjectsPage
            projects={cmsData.projects}
            onNavigate={navigate}
            onOpenQuickQuote={handleOpenQuickQuote}
            adminActions={storefrontAdminActions}
          />
        );

      case '/blog':
        return (
          <BlogPage
            blogs={cmsData.blogs}
            onNavigate={navigate}
            adminActions={storefrontAdminActions}
          />
        );

      case '/lien-he':
        return (
          <ContactPage
            contactInfo={cmsData.contactInfo}
            onNavigate={navigate}
            adminActions={storefrontAdminActions}
          />
        );

      default:
        return (
          <>
            <HeroSection onNavigate={navigate} onOpenQuickQuote={handleOpenQuickQuote} />

            <CostEstimator
              onRequestQuote={handleOpenEstimateQuote}
              onAddEstimatedSystemToCart={handleAddEstimatedSystemToCart}
            />

            <ProductCatalog
              products={cmsData.products}
              categories={cmsData.categories}
              activeCategory={selectedCategory}
              activeBrand={selectedBrand}
              currentPage={productPage}
              onChangeCategory={handleChangeCategoryInCatalog}
              onChangeBrand={handleChangeBrandInCatalog}
              onChangePage={handleChangeProductPage}
              onAddToCart={handleAddProductToCart}
              onRequestProductConsult={handleOpenProductConsult}
              onViewProductDetail={handleViewProductDetail}
              adminActions={storefrontAdminActions}
            />

            <PackagesAndProof
              packages={cmsData.packages}
              onAddPackageToCart={handleAddPackageToCart}
              onConsultPackage={handleOpenPackageConsult}
              adminActions={storefrontAdminActions}
            />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0F223D]">
      <div className="sticky top-0 z-40">
        {adminToken && (
          <StorefrontAdminBar
            username={adminUsername}
            onOpenAdmin={() => {
              setAdminLaunchAction(null);
              setAdminOpen(true);
            }}
            onLogout={() => void handleAdminLogoutWithServer()}
          />
        )}
        <Header
          currentPath={pathname}
          cartCount={totalCartCount}
          products={cmsData.products}
          categories={cmsData.categories}
          onNavigate={navigate}
          onOpenCart={() => setCartOpen(true)}
          onSelectProductFilter={handleSelectProductFilter}
        />
      </div>

      <main className="flex-1">{renderPage()}</main>

      <Footer
        contactInfo={cmsData.contactInfo}
        onNavigate={navigate}
        onOpenQuickQuote={handleOpenQuickQuote}
      />

      <FloatingZaloButton contactInfo={cmsData.contactInfo} />

      <CartDrawer
        isOpen={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      <QuoteModal
        context={quoteContext}
        contactInfo={cmsData.contactInfo}
        onClose={() => setQuoteContext(null)}
      />

      <AdminModal
        isOpen={adminOpen}
        onClose={() => setAdminOpen(false)}
        cmsData={cmsData}
        onUpdateCmsData={setCmsData}
        adminToken={adminToken}
        adminUsername={adminUsername}
        onAuthSuccess={handleAdminAuthSuccess}
        onLogout={handleAdminLogout}
        launchAction={adminLaunchAction}
        onConsumeLaunchAction={() => setAdminLaunchAction(null)}
        onQuickActionSaved={(msg) => showToast(msg)}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 right-5 z-50 flex items-center gap-3 px-4 py-3 bg-[#0F223D] text-white text-sm font-medium rounded-xl shadow-lg border border-white/10"
        >
          <Check className="w-4 h-4 text-[#F5A600] shrink-0" aria-hidden="true" />
          <span>{toast.message}</span>
          {toast.showCartLink && (
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="ml-1 text-xs font-semibold text-[#F5A600] hover:underline whitespace-nowrap cursor-pointer"
            >
              Xem giỏ
            </button>
          )}
        </div>
      )}
    </div>
  );
}
