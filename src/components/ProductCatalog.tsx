import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Images,
  Search,
  ShoppingBag,
  Tags,
} from 'lucide-react';
import {
  CategoryMenuBranch,
  ProductCategory,
  ProductVariant,
  SolarProduct,
  formatVnd,
} from '../data/solarData';
import { PaginationBar } from './PaginationBar';
import {
  InlineAdminAddButton,
  InlineAdminCardBar,
  StorefrontAdminActions,
} from './InlineAdminControls';
import { getGoogleDriveFallbackUrl, normalizeImageUrl } from '../utils/imageUrl';

export function getProductImages(product: SolarProduct): string[] {
  const urls: string[] = [];
  if (product.image?.trim()) {
    const normalized = normalizeImageUrl(product.image);
    if (normalized) urls.push(normalized);
  }
  if (Array.isArray(product.images)) {
    for (const url of product.images) {
      const normalized = normalizeImageUrl(url || '');
      if (normalized && !urls.includes(normalized)) {
        urls.push(normalized);
      }
    }
  }
  return urls;
}

export function getCategoryFallbackImage(category: string): string | null {
  if (category === 'solar-panel') return '/src/assets/images/product_solar_panel_1795829403681.jpg';
  if (category === 'inverter') return '/src/assets/images/product_solax_x1_hybrid_1795829400282.jpg';
  if (category === 'energy-storage' || category === 'battery') {
    return '/src/assets/images/product_solax_battery_1795829403265.jpg';
  }
  return null;
}

const STOREFRONT_PRODUCTS_PER_PAGE = 9;
const INITIAL_VISIBLE_BRANDS = 5;

interface ProductCatalogProps {
  categories: CategoryMenuBranch[];
  products: SolarProduct[];
  activeCategory: ProductCategory;
  activeBrand: string | null;
  currentPage: number;
  onChangeCategory: (category: ProductCategory) => void;
  onChangeBrand: (brand: string | null) => void;
  onChangePage: (page: number) => void;
  onAddToCart: (product: SolarProduct, variant: ProductVariant, quantity: number) => void;
  onRequestProductConsult: (product: SolarProduct, variant: ProductVariant) => void;
  onViewProductDetail: (product: SolarProduct) => void;
  adminActions?: StorefrontAdminActions;
}

function SmartMeterIllustration() {
  return (
    <div className="w-full h-full flex items-center justify-center bg-[#F4F6F9] p-6">
      <svg
        viewBox="0 0 320 240"
        fill="none"
        className="w-full h-full max-w-[260px]"
        role="img"
        aria-label="Minh họa kỹ thuật bộ SolaX Pocket WiFi 3.0 và Smart Meter"
      >
        <ellipse cx="160" cy="206" rx="108" ry="11" fill="#E2E8F0" />
        <rect
          x="64"
          y="46"
          width="112"
          height="148"
          rx="12"
          fill="#FFFFFF"
          stroke="#CBD5E1"
          strokeWidth="2"
        />
        <rect x="78" y="64" width="84" height="44" rx="6" fill="#0F223D" />
        <text
          x="88"
          y="85"
          fill="#F5A600"
          fontSize="11"
          fontWeight="700"
          fontFamily="JetBrains Mono, monospace"
        >
          0.00 kW
        </text>
        <text
          x="88"
          y="99"
          fill="#CBD5E1"
          fontSize="8.5"
          fontFamily="JetBrains Mono, monospace"
        >
          ZERO EXPORT
        </text>
        <rect x="78" y="118" width="84" height="3" rx="1.5" fill="#F5A600" />
        <text
          x="78"
          y="138"
          fill="#0F223D"
          fontSize="10"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          SOLAX METER
        </text>
        <text x="78" y="152" fill="#5C6F87" fontSize="8.5">
          RS485 · CT Sensor
        </text>
        <g fill="#0F223D">
          <rect x="82" y="172" width="12" height="12" rx="2" />
          <rect x="102" y="172" width="12" height="12" rx="2" />
          <rect x="122" y="172" width="12" height="12" rx="2" />
          <rect x="142" y="172" width="12" height="12" rx="2" />
        </g>
        <rect
          x="198"
          y="78"
          width="58"
          height="112"
          rx="12"
          fill="#FFFFFF"
          stroke="#CBD5E1"
          strokeWidth="2"
        />
        <rect x="215" y="64" width="24" height="16" rx="3" fill="#0F223D" />
        <circle cx="227" cy="112" r="14" fill="#FFF8E6" />
        <path
          d="M218 111C223 106 231 106 236 111M221 115C224.5 112 229.5 112 233 115"
          stroke="#F5A600"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle cx="227" cy="119" r="2" fill="#0F223D" />
        <text
          x="227"
          y="148"
          textAnchor="middle"
          fill="#0F223D"
          fontSize="9"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          WiFi 3.0
        </text>
        <text x="227" y="162" textAnchor="middle" fill="#5C6F87" fontSize="8">
          SolaX Cloud
        </text>
      </svg>
    </div>
  );
}

function AcDcBoxIllustration() {
  return (
    <div className="w-full h-full flex items-center justify-center bg-[#F4F6F9] p-6">
      <svg
        viewBox="0 0 320 240"
        fill="none"
        className="w-full h-full max-w-[260px]"
        role="img"
        aria-label="Minh họa kỹ thuật tủ điện AC/DC chống sét và cáp Solar YJC"
      >
        <ellipse cx="160" cy="206" rx="108" ry="11" fill="#E2E8F0" />
        <rect
          x="74"
          y="42"
          width="172"
          height="148"
          rx="12"
          fill="#FFFFFF"
          stroke="#CBD5E1"
          strokeWidth="2"
        />
        <rect x="88" y="56" width="144" height="10" rx="3" fill="#0F223D" />
        <rect x="88" y="72" width="144" height="3" rx="1.5" fill="#F5A600" />
        {/* Modular DIN-rail breakers */}
        <g>
          <rect x="92" y="88" width="28" height="58" rx="4" fill="#F7F9FB" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="98" y="108" width="16" height="10" rx="2" fill="#0F223D" />
          <text x="106" y="138" textAnchor="middle" fill="#5C6F87" fontSize="7.5" fontWeight="700">DC</text>

          <rect x="128" y="88" width="28" height="58" rx="4" fill="#F7F9FB" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="134" y="108" width="16" height="10" rx="2" fill="#F5A600" />
          <text x="142" y="138" textAnchor="middle" fill="#5C6F87" fontSize="7.5" fontWeight="700">SPD</text>

          <rect x="164" y="88" width="28" height="58" rx="4" fill="#F7F9FB" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="170" y="108" width="16" height="10" rx="2" fill="#0F223D" />
          <text x="178" y="138" textAnchor="middle" fill="#5C6F87" fontSize="7.5" fontWeight="700">AC</text>

          <rect x="200" y="88" width="28" height="58" rx="4" fill="#F7F9FB" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="206" y="108" width="16" height="10" rx="2" fill="#0F223D" />
          <text x="214" y="138" textAnchor="middle" fill="#5C6F87" fontSize="7.5" fontWeight="700">ATS</text>
        </g>
        <text
          x="160"
          y="170"
          textAnchor="middle"
          fill="#0F223D"
          fontSize="10"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          TỦ ĐIỆN AC/DC IP65 · SOLAR
        </text>
        {/* Cable glands */}
        <g fill="#0F223D">
          <rect x="108" y="190" width="10" height="10" rx="2" />
          <rect x="136" y="190" width="10" height="10" rx="2" />
          <rect x="174" y="190" width="10" height="10" rx="2" />
          <rect x="202" y="190" width="10" height="10" rx="2" />
        </g>
      </svg>
    </div>
  );
}

function MountingRailIllustration() {
  return (
    <div className="w-full h-full flex items-center justify-center bg-[#F4F6F9] p-6">
      <svg
        viewBox="0 0 320 240"
        fill="none"
        className="w-full h-full max-w-[260px]"
        role="img"
        aria-label="Minh họa kỹ thuật hệ khung nhôm định hình và kẹp mái Anodized"
      >
        <ellipse cx="160" cy="202" rx="112" ry="11" fill="#E2E8F0" />
        {/* Angled aluminum rail profiles */}
        <path
          d="M54 146L234 78L266 96L86 164L54 146Z"
          fill="#FFFFFF"
          stroke="#94A3B8"
          strokeWidth="2"
        />
        <path
          d="M54 146L86 164V182L54 164V146Z"
          fill="#CBD5E1"
          stroke="#94A3B8"
          strokeWidth="1.5"
        />
        <path
          d="M86 164L266 96V114L86 182V164Z"
          fill="#E2E8F0"
          stroke="#94A3B8"
          strokeWidth="1.5"
        />
        {/* Mid Clamp in SolaX Navy + Gold Bolt */}
        <rect x="148" y="96" width="26" height="22" rx="3" fill="#0F223D" />
        <rect x="157" y="88" width="8" height="14" rx="1.5" fill="#F5A600" />
        {/* L-Foot bracket */}
        <path
          d="M196 138H224V178H210V152H196V138Z"
          fill="#0F223D"
        />
        <circle cx="217" cy="145" r="3" fill="#F5A600" />
        <text
          x="160"
          y="48"
          textAnchor="middle"
          fill="#0F223D"
          fontSize="10"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          AL6005-T5 ANODIZED · INOX 304
        </text>
      </svg>
    </div>
  );
}

export function ProductMedia({
  product,
  srcOverride,
  className = '',
  paddingClass = 'p-3',
}: {
  product: SolarProduct;
  srcOverride?: string;
  className?: string;
  paddingClass?: string;
}) {
  const [errorStage, setErrorStage] = useState<{ src: string; stage: 1 | 2 } | null>(null);
  const rawSrc = srcOverride ?? product.image ?? product.images?.[0];
  const primarySrc = rawSrc ? normalizeImageUrl(rawSrc) : '';
  const currentStage = primarySrc && errorStage?.src === primarySrc ? errorStage.stage : 0;
  const driveFallback = primarySrc ? getGoogleDriveFallbackUrl(primarySrc) : null;
  const activeSrc =
    currentStage === 0
      ? primarySrc
      : currentStage === 1 && driveFallback
        ? driveFallback
        : '';
  const failed = !activeSrc;

  if (failed) {
    if (product.customIllustration === 'smart-meter') {
      return (
        <div className={`w-full h-full ${className}`}>
          <SmartMeterIllustration />
        </div>
      );
    }
    if (product.customIllustration === 'ac-dc-box') {
      return (
        <div className={`w-full h-full ${className}`}>
          <AcDcBoxIllustration />
        </div>
      );
    }
    if (product.customIllustration === 'mounting-rail') {
      return (
        <div className={`w-full h-full ${className}`}>
          <MountingRailIllustration />
        </div>
      );
    }
    const fallbackImg = getCategoryFallbackImage(product.category);
    if (fallbackImg) {
      return (
        <div className={`w-full h-full flex items-center justify-center bg-white ${paddingClass} ${className}`}>
          <img
            src={fallbackImg}
            alt={`${product.name} - ${product.brand} tại An Vui Solar`}
            className="max-w-full max-h-full w-full h-full object-contain object-center transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </div>
      );
    }
    if (product.category === 'tu-dien-solar') {
      return (
        <div className={`w-full h-full ${className}`}>
          <AcDcBoxIllustration />
        </div>
      );
    }
    return (
      <div className={`w-full h-full ${className}`}>
        <SmartMeterIllustration />
      </div>
    );
  }

  return (
    <div className={`w-full h-full flex items-center justify-center bg-white ${paddingClass} ${className}`}>
      <img
        src={activeSrc}
        alt={`${product.name} - ${product.brand} tại An Vui Solar`}
        referrerPolicy="no-referrer"
        onError={() => {
          if (currentStage === 0 && driveFallback) {
            setErrorStage({ src: primarySrc, stage: 1 });
          } else {
            setErrorStage({ src: primarySrc, stage: 2 });
          }
        }}
        className="max-w-full max-h-full w-full h-full object-contain object-center transition-transform duration-300 group-hover:scale-[1.03]"
      />
    </div>
  );
}

export function ProductCatalog({
  categories,
  products,
  activeCategory,
  activeBrand,
  currentPage,
  onChangeCategory,
  onChangeBrand,
  onChangePage,
  onAddToCart,
  onRequestProductConsult,
  onViewProductDetail,
  adminActions,
}: ProductCatalogProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showAllBrands, setShowAllBrands] = useState(false);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  // Reset brand expansion when switching categories
  useEffect(() => {
    setShowAllBrands(false);
  }, [activeCategory]);

  const categoryTabs = useMemo(
    () => [
      { id: 'all' as ProductCategory, label: 'Tất cả sản phẩm' },
      ...categories.map((c) => ({ id: c.id as ProductCategory, label: c.label })),
    ],
    [categories]
  );

  // Dynamically compute available brands from both Admin-configured categories and live products
  const availableBrands = useMemo(() => {
    const merged = new Set<string>();
    if (activeCategory === 'all') {
      categories.forEach((c) => c.brands.forEach((b) => merged.add(b)));
      products.forEach((p) => {
        if (p.brand) merged.add(p.brand);
      });
    } else {
      const cat = categories.find((c) => c.id === activeCategory);
      cat?.brands.forEach((b) => merged.add(b));
      products
        .filter((p) => p.category === activeCategory && p.brand)
        .forEach((p) => merged.add(p.brand));
    }
    const unique = Array.from(merged);
    if (unique.includes('SolaX')) {
      return ['SolaX', ...unique.filter((b) => b !== 'SolaX')];
    }
    return unique;
  }, [categories, products, activeCategory]);

  const visibleBrands = useMemo(() => {
    if (showAllBrands || availableBrands.length <= INITIAL_VISIBLE_BRANDS) {
      return availableBrands;
    }
    const firstFive = availableBrands.slice(0, INITIAL_VISIBLE_BRANDS);
    if (
      activeBrand &&
      !firstFive.some((b) => b.toLowerCase() === activeBrand.toLowerCase())
    ) {
      const matched = availableBrands.find(
        (b) => b.toLowerCase() === activeBrand.toLowerCase()
      );
      if (matched) return [...firstFive, matched];
    }
    return firstFive;
  }, [availableBrands, showAllBrands, activeBrand]);

  const hiddenBrandCount = Math.max(0, availableBrands.length - visibleBrands.length);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((item) => {
      const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
      const matchesBrand = !activeBrand || item.brand.toLowerCase() === activeBrand.toLowerCase();
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.brand.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q) ||
        item.shortDesc.toLowerCase().includes(q) ||
        item.sku.toLowerCase().includes(q);
      return matchesCategory && matchesBrand && matchesSearch;
    });
  }, [products, activeCategory, activeBrand, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / STOREFRONT_PRODUCTS_PER_PAGE));
  const safeCurrentPage = Math.min(Math.max(1, currentPage), totalPages);
  const paginatedProducts = useMemo(() => {
    const start = (safeCurrentPage - 1) * STOREFRONT_PRODUCTS_PER_PAGE;
    return filteredProducts.slice(start, start + STOREFRONT_PRODUCTS_PER_PAGE);
  }, [filteredProducts, safeCurrentPage]);

  const handleSelectPage = (nextPage: number) => {
    const clamped = Math.min(Math.max(1, nextPage), totalPages);
    onChangePage(clamped);
    const section = document.getElementById('san-pham');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleQuickAdd = (product: SolarProduct) => {
    const defaultVariant = product.variants[0];
    onAddToCart(product, defaultVariant, 1);
    setRecentlyAddedId(product.id);
    window.setTimeout(() => {
      setRecentlyAddedId((prev) => (prev === product.id ? null : prev));
    }, 1500);
  };

  return (
    <section id="san-pham" className="bg-white py-16 lg:py-24 border-b border-[#E5EAF0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Search Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-[#D48D00] mb-2">
              Sản phẩm chính hãng · Đầy đủ CO/CQ · Bảo hành toàn quốc
            </p>
            <h2
              className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[#0F223D] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Danh mục sản phẩm điện mặt trời
            </h2>
          </div>

          {/* Search Input + Inline Admin Actions */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 w-full lg:w-auto shrink-0">
            <div className="relative w-full sm:w-72 lg:w-80 shrink-0">
              <Search
                className="w-4 h-4 text-[#5C6F87] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (currentPage !== 1) onChangePage(1);
                }}
                placeholder="Tìm tên sản phẩm, mã SKU hoặc hãng..."
                aria-label="Tìm kiếm sản phẩm điện mặt trời"
                className="w-full h-11 pl-10 pr-4 text-sm text-[#0F223D] bg-[#F7F9FB] border border-[#E5EAF0] rounded-lg focus:bg-white focus:border-[#F5A600] focus:ring-2 focus:ring-[#F5A600]/20 outline-none transition-all"
              />
            </div>

            {adminActions?.isAdmin && (
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <InlineAdminAddButton
                  label="Thêm sản phẩm"
                  onClick={() =>
                    adminActions.onCreate('products', {
                      presetCategory: activeCategory !== 'all' ? activeCategory : undefined,
                      presetBrand: activeBrand || undefined,
                    })
                  }
                />
                <button
                  type="button"
                  onClick={() => adminActions.onOpenTab('categories')}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-semibold text-[#0F223D] bg-[#FFF8E6] hover:bg-[#FDEFC7] border border-[#F5A600]/70 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
                >
                  <Tags className="w-4 h-4 text-[#D48D00]" aria-hidden="true" />
                  <span>Loại &amp; Hãng</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Level 1 Filter: Loại sản phẩm (Category Tabs) */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-4">
          {categoryTabs.map((tab) => {
            const active = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onChangeCategory(tab.id)}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] ${
                  active
                    ? 'bg-[#0F223D] text-white'
                    : 'bg-[#F7F9FB] text-[#334863] hover:bg-[#EDF2F7] hover:text-[#0F223D]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Level 2 Filter: Hãng sản xuất (Brand Selector Row) */}
        <div className="flex flex-wrap items-center gap-2 pb-6 mb-8 border-b border-[#E5EAF0]">
          <span className="text-xs font-semibold text-[#5C6F87] mr-1">Lọc theo hãng:</span>

          <button
            type="button"
            onClick={() => onChangeBrand(null)}
            className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[36px] ${
              activeBrand === null
                ? 'bg-[#FFF8E6] border-[#F5A600] text-[#0F223D] font-semibold'
                : 'bg-white border-[#E5EAF0] text-[#334863] hover:border-[#CBD5E1]'
            }`}
          >
            Tất cả hãng
          </button>

          {visibleBrands.map((brand) => {
            const isSelected = activeBrand?.toLowerCase() === brand.toLowerCase();
            return (
              <button
                key={brand}
                type="button"
                onClick={() => onChangeBrand(isSelected ? null : brand)}
                className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[36px] ${
                  isSelected
                    ? 'bg-[#FFF8E6] border-[#F5A600] text-[#0F223D] font-semibold'
                    : 'bg-white border-[#E5EAF0] text-[#334863] hover:border-[#CBD5E1] hover:text-[#0F223D]'
                }`}
              >
                {brand}
              </button>
            );
          })}

          {availableBrands.length > INITIAL_VISIBLE_BRANDS && (
            <button
              type="button"
              onClick={() => setShowAllBrands((prev) => !prev)}
              aria-expanded={showAllBrands}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-semibold text-[#0F223D] bg-[#F7F9FB] hover:bg-[#EDF2F7] border border-[#D4DDE7] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[36px]"
            >
              {showAllBrands ? (
                <>
                  <span>Thu gọn</span>
                  <ChevronUp className="w-4 h-4 text-[#5C6F87]" aria-hidden="true" />
                </>
              ) : (
                <>
                  <span>Xem thêm +{hiddenBrandCount} hãng</span>
                  <ChevronDown className="w-4 h-4 text-[#D48D00]" aria-hidden="true" />
                </>
              )}
            </button>
          )}
        </div>

        {/* 3-Column Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-16 text-center border border-[#E5EAF0] rounded-xl bg-[#FAFBFD]">
            <p className="font-display font-semibold text-[#0F223D]">
              Không tìm thấy sản phẩm phù hợp với bộ lọc hiện tại
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                onChangeCategory('all');
              }}
              className="mt-4 px-4 py-2 text-sm font-semibold text-[#0F223D] bg-[#F5A600] hover:bg-[#DE9500] rounded-lg cursor-pointer"
            >
              Xem toàn bộ sản phẩm
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {paginatedProducts.map((product) => {
              const baseVariant = product.variants[0];
              const isAdded = recentlyAddedId === product.id;
              const galleryCount = getProductImages(product).length;

              return (
                <article
                  key={product.id}
                  className="group flex flex-col justify-between bg-white border border-[#E5EAF0] rounded-xl overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div>
                    {adminActions?.isAdmin && (
                      <InlineAdminCardBar
                        itemLabel={product.name}
                        onEdit={() => adminActions.onEdit('products', product.id)}
                        onDelete={() => adminActions.onDelete('products', product.id, product.name)}
                      />
                    )}
                    {/* Spacious Uncropped 4:3 Product Showcase */}
                    <button
                      type="button"
                      onClick={() => onViewProductDetail(product)}
                      className="relative block w-full aspect-[4/3] bg-white border-b border-[#EEF2F6] overflow-hidden cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#F5A600]"
                      aria-label={`Xem chi tiết ${product.name}`}
                    >
                      <ProductMedia product={product} paddingClass="p-3 sm:p-4" />
                      {galleryCount > 1 && (
                        <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-semibold text-[#0F223D] bg-white/95 border border-[#E5EAF0] rounded-md shadow-xs tabular-nums">
                          <Images className="w-3 h-3 text-[#D48D00]" aria-hidden="true" />
                          <span>{galleryCount} ảnh</span>
                        </span>
                      )}
                    </button>

                    {/* Clean Unboxed Card Body */}
                    <div className="p-5 sm:p-6">
                      <div className="flex items-center gap-2 text-xs text-[#5C6F87]">
                        <span className="font-semibold text-[#0F223D]">{product.brand}</span>
                        <span aria-hidden="true">·</span>
                        <span>{product.categoryLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{product.availability}</span>
                      </div>

                      <h3 className="mt-2 font-display font-bold text-lg text-[#0F223D] leading-snug">
                        <button
                          type="button"
                          onClick={() => onViewProductDetail(product)}
                          className="text-left hover:text-[#1B365D] transition-colors cursor-pointer"
                        >
                          {product.name}
                        </button>
                      </h3>

                      <p className="mt-2 text-sm text-[#334863] leading-relaxed line-clamp-2">
                        {product.shortDesc}
                      </p>

                      <div className="mt-4 text-xs text-[#5C6F87]">
                        Phiên bản: {product.variants.map((v) => v.label).join(' / ')}
                      </div>
                    </div>
                  </div>

                  {/* Aligned Price & Action Footer */}
                  <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-4 border-t border-[#E5EAF0] flex items-center justify-between gap-3">
                    <div>
                      <span className="block text-xs text-[#5C6F87]">
                        {baseVariant.priceVnd > 0 ? `Giá từ (${baseVariant.label})` : `Đơn vị: ${baseVariant.label}`}
                      </span>
                      <span className="font-display font-extrabold text-base sm:text-lg text-[#0F223D] tabular-nums">
                        {baseVariant.priceVnd > 0 ? `${formatVnd(baseVariant.priceVnd)} đ` : 'Liên hệ báo giá'}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => onViewProductDetail(product)}
                        className="px-3 py-2 text-xs sm:text-sm font-semibold text-[#0F223D] hover:bg-[#F7F9FB] border border-[#E5EAF0] rounded-lg transition-colors whitespace-nowrap cursor-pointer min-h-[40px]"
                      >
                        Chi tiết
                      </button>
                      {baseVariant.priceVnd > 0 ? (
                        <button
                          type="button"
                          onClick={() => handleQuickAdd(product)}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer min-h-[40px] ${
                            isAdded
                              ? 'bg-[#0F223D] text-white'
                              : 'bg-[#F5A600] hover:bg-[#DE9500] text-[#0F223D]'
                          }`}
                        >
                          {isAdded ? (
                            <>
                              <Check className="w-4 h-4" aria-hidden="true" />
                              <span>Đã thêm</span>
                            </>
                          ) : (
                            <>
                              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                              <span>Thêm</span>
                            </>
                          )}
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onRequestProductConsult(product, baseVariant)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer min-h-[40px] bg-[#F5A600] hover:bg-[#DE9500] text-[#0F223D]"
                        >
                          <span>Báo giá</span>
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
            </div>

            <PaginationBar
              currentPage={safeCurrentPage}
              totalItems={filteredProducts.length}
              pageSize={STOREFRONT_PRODUCTS_PER_PAGE}
              itemLabel="sản phẩm"
              onPageChange={handleSelectPage}
            />
          </>
        )}
      </div>
    </section>
  );
}
