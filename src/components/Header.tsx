import { useEffect, useMemo, useRef, useState } from 'react';
import { Calculator, ChevronDown, ChevronRight, Menu, ShoppingBag, X } from 'lucide-react';
import { CategoryMenuBranch, ProductCategory, SolarProduct } from '../data/solarData';
import { isProductDetailPath, isProductsPath } from '../utils/router';

interface HeaderProps {
  currentPath: string;
  cartCount: number;
  categories: CategoryMenuBranch[];
  products: SolarProduct[];
  onNavigate: (path: string) => void;
  onOpenCart: () => void;
  onSelectProductFilter: (category: ProductCategory, brand: string | null) => void;
}

const LEFT_NAV_ITEMS = [
  { path: '/', label: 'Trang chủ' },
  { path: '/gioi-thieu', label: 'Giới thiệu' },
  { path: '/lap-dat-tron-goi', label: 'Lắp đặt trọn gói' },
];

const RIGHT_NAV_ITEMS = [
  { path: '/solar-pump', label: 'Solar Pump' },
  { path: '/du-an', label: 'Dự án' },
  { path: '/blog', label: 'Blog' },
  { path: '/lien-he', label: 'Liên hệ' },
];

export function Header({
  currentPath,
  cartCount,
  categories,
  products,
  onNavigate,
  onOpenCart,
  onSelectProductFilter,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [desktopDropdownOpen, setDesktopDropdownOpen] = useState(false);
  const [hoveredCategoryId, setHoveredCategoryId] = useState<string>(
    categories[0]?.id || 'solar-panel'
  );
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDesktopDropdownOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDesktopDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleLinkClick = (path: string) => {
    setDesktopDropdownOpen(false);
    setMobileMenuOpen(false);
    setMobileProductsOpen(false);
    onNavigate(path);
  };

  const handleChooseProduct = (category: ProductCategory, brand: string | null) => {
    onSelectProductFilter(category, brand);
    setDesktopDropdownOpen(false);
    setMobileMenuOpen(false);
    setMobileProductsOpen(false);
  };

  const dynamicCategoryTree = useMemo(
    () =>
      categories.map((branch) => {
        const merged = new Set<string>(branch.brands.filter(Boolean));
        products
          .filter((p) => p.category === branch.id && p.brand.trim())
          .forEach((p) => merged.add(p.brand.trim()));
        return {
          ...branch,
          brands: Array.from(merged),
        };
      }),
    [categories, products]
  );

  const activeBranch =
    dynamicCategoryTree.find((branch) => branch.id === hoveredCategoryId) ??
    dynamicCategoryTree[0];

  const isProductsActive = isProductsPath(currentPath) || isProductDetailPath(currentPath);
  const isEstimatorActive = currentPath === '/du-toan-chi-phi';

  const navLinkClass = (path: string) =>
    `relative py-1 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5A600] rounded-xs after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:bg-[#F5A600] after:transition-all after:duration-200 ${
      currentPath === path
        ? 'text-[#0F223D] font-semibold after:w-full'
        : 'text-[#334863] hover:text-[#0F223D] after:w-0 hover:after:w-full'
    }`;

  return (
    <header className="relative z-40 bg-white/95 backdrop-blur-md border-b border-[#E5EAF0]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 xl:gap-6">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('/');
          }}
          className="inline-flex items-center gap-2 text-base xl:text-lg font-display font-extrabold tracking-tight text-[#0F223D] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5A600] rounded"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <circle cx="12" cy="12" r="5" fill="#F5A600" />
            <path
              d="M12 2V4.5M12 19.5V22M4.93 4.93L6.7 6.7M17.3 17.3L19.07 19.07M2 12H4.5M19.5 12H22M4.93 19.07L6.7 17.3M17.3 6.7L19.07 4.93"
              stroke="#0F223D"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          <span>AN VUI SOLAR</span>
        </a>

        {/* Zone 2: Full 8-item Navigation Bar with Cascading "Sản phẩm" Dropdown */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden lg:flex items-center gap-4 xl:gap-6 text-[13px] xl:text-sm font-medium"
        >
          {LEFT_NAV_ITEMS.map((item) => (
            <a
              key={item.path}
              href={item.path}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(item.path);
              }}
              className={navLinkClass(item.path)}
            >
              {item.label}
            </a>
          ))}

          {/* Cascading Dropdown: Sản phẩm */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setDesktopDropdownOpen(true)}
            onMouseLeave={() => setDesktopDropdownOpen(false)}
          >
            <button
              type="button"
              onClick={() => handleChooseProduct('all', null)}
              aria-expanded={desktopDropdownOpen}
              aria-haspopup="menu"
              className={`inline-flex items-center gap-1 py-2 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5A600] rounded-xs ${
                isProductsActive || desktopDropdownOpen
                  ? 'text-[#0F223D] font-semibold'
                  : 'text-[#334863] hover:text-[#0F223D]'
              }`}
            >
              <span>Sản phẩm</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  desktopDropdownOpen ? 'rotate-180 text-[#D48D00]' : 'text-[#5C6F87]'
                }`}
                aria-hidden="true"
              />
            </button>

            {desktopDropdownOpen && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[540px] z-50">
                <div className="bg-white border border-[#E5EAF0] rounded-xl shadow-xl overflow-hidden grid grid-cols-12">
                  {/* Left: 4 Categories */}
                  <div className="col-span-6 bg-[#FAFBFD] border-r border-[#E5EAF0] p-2.5 space-y-1">
                    <p className="px-3 pt-1.5 pb-1 text-[11px] font-semibold text-[#5C6F87]">
                      Loại sản phẩm
                    </p>
                    {dynamicCategoryTree.map((branch) => {
                      const isHovered = branch.id === activeBranch.id;
                      return (
                        <button
                          key={branch.id}
                          type="button"
                          onMouseEnter={() => setHoveredCategoryId(branch.id)}
                          onFocus={() => setHoveredCategoryId(branch.id)}
                          onClick={() => handleChooseProduct(branch.id, null)}
                          className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg text-left transition-colors cursor-pointer ${
                            isHovered
                              ? 'bg-white text-[#0F223D] font-semibold shadow-2xs ring-1 ring-[#E5EAF0]'
                              : 'text-[#334863] hover:bg-white/70 hover:text-[#0F223D]'
                          }`}
                        >
                          <div>
                            <span className="block text-sm leading-tight">{branch.label}</span>
                            <span className="block text-[11px] font-normal text-[#5C6F87] mt-0.5 line-clamp-1">
                              {branch.brands.join(' · ')}
                            </span>
                          </div>
                          <ChevronRight
                            className={`w-4 h-4 shrink-0 ${
                              isHovered ? 'text-[#D48D00]' : 'text-[#94A3B8]'
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      );
                    })}

                    <div className="pt-1.5 mt-1.5 border-t border-[#E5EAF0]">
                      <button
                        type="button"
                        onClick={() => handleChooseProduct('all', null)}
                        className="w-full px-3 py-2 text-left text-xs font-semibold text-[#D48D00] hover:text-[#0F223D] transition-colors cursor-pointer"
                      >
                        Xem tất cả sản phẩm →
                      </button>
                    </div>
                  </div>

                  {/* Right: Brands per Category */}
                  <div className="col-span-6 p-4 flex flex-col justify-between bg-white">
                    <div>
                      <p className="text-[11px] font-semibold text-[#5C6F87]">
                        Hãng · {activeBranch.label}
                      </p>
                      <p className="text-xs text-[#5C6F87] mt-0.5 mb-3">
                        {activeBranch.description}
                      </p>

                      <div className="space-y-1 max-h-[300px] overflow-y-auto pr-1">
                        <button
                          type="button"
                          onClick={() => handleChooseProduct(activeBranch.id, null)}
                          className="w-full px-3 py-2 text-left text-sm font-medium text-[#334863] hover:bg-[#F7F9FB] hover:text-[#0F223D] rounded-lg transition-colors cursor-pointer"
                        >
                          Tất cả hãng {activeBranch.label.toLowerCase()}
                        </button>

                        {activeBranch.brands.map((brand) => (
                          <button
                            key={brand}
                            type="button"
                            onClick={() => handleChooseProduct(activeBranch.id, brand)}
                            className="w-full flex items-center justify-between px-3 py-2 text-left text-sm font-semibold text-[#0F223D] hover:bg-[#FFF8E6] rounded-lg transition-colors cursor-pointer group"
                          >
                            <span>{brand}</span>
                            <span className="text-xs font-normal text-[#5C6F87] group-hover:text-[#0F223D]">
                              Xem
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <p className="pt-3 mt-3 border-t border-[#E5EAF0] text-[11px] text-[#5C6F87]">
                      Hàng chính hãng đầy đủ CO/CQ · Bảo hành toàn quốc
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {RIGHT_NAV_ITEMS.map((item) => (
            <a
              key={item.path}
              href={item.path}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(item.path);
              }}
              className={navLinkClass(item.path)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Prominent "Dự toán chi phí" Button + Compact Cart Action */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <a
            href="/du-toan-chi-phi"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/du-toan-chi-phi');
            }}
            className={`inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-bold rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F223D] ${
              isEstimatorActive
                ? 'bg-[#0F223D] text-[#F5A600] ring-2 ring-[#F5A600]'
                : 'bg-[#F5A600] hover:bg-[#DE9500] text-[#0F223D]'
            }`}
          >
            <Calculator className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Dự toán chi phí</span>
          </a>

          <button
            type="button"
            onClick={onOpenCart}
            className="relative inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#0F223D] bg-[#F7F9FB] hover:bg-[#EDF2F7] border border-[#E5EAF0] transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5A600]"
            aria-label={`Mở giỏ hàng, hiện có ${cartCount} sản phẩm`}
          >
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 inline-flex items-center justify-center rounded-full bg-[#0F223D] text-[#F5A600] font-mono text-[10px] font-bold tabular-nums">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#0F223D] hover:bg-[#F7F9FB] border border-[#E5EAF0] cursor-pointer"
            aria-label={mobileMenuOpen ? 'Đóng menu' : 'Mở menu điều hướng'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Điều hướng di động"
          className="lg:hidden border-t border-[#E5EAF0] bg-white px-4 py-3 space-y-1 max-h-[82vh] overflow-y-auto"
        >
          {LEFT_NAV_ITEMS.map((item) => (
            <a
              key={item.path}
              href={item.path}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(item.path);
              }}
              className={`block px-3 py-2.5 text-sm rounded-lg ${
                currentPath === item.path
                  ? 'bg-[#FFF8E6] text-[#0F223D] font-bold'
                  : 'text-[#0F223D] font-medium hover:bg-[#F7F9FB]'
              }`}
            >
              {item.label}
            </a>
          ))}

          <div>
            <button
              type="button"
              onClick={() => setMobileProductsOpen((prev) => !prev)}
              className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-medium text-[#0F223D] hover:bg-[#F7F9FB] rounded-lg cursor-pointer"
              aria-expanded={mobileProductsOpen}
            >
              <span>Sản phẩm</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${mobileProductsOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {mobileProductsOpen && (
              <div className="mt-1 ml-2 pl-3 border-l border-[#E5EAF0] space-y-3 py-2">
                {dynamicCategoryTree.map((branch) => (
                  <div key={branch.id}>
                    <button
                      type="button"
                      onClick={() => handleChooseProduct(branch.id, null)}
                      className="block text-sm font-bold text-[#0F223D] py-1 cursor-pointer"
                    >
                      {branch.label}
                    </button>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {branch.brands.map((brand) => (
                        <button
                          key={brand}
                          type="button"
                          onClick={() => handleChooseProduct(branch.id, brand)}
                          className="px-2.5 py-1.5 text-xs font-medium text-[#334863] bg-[#F7F9FB] hover:bg-[#FFF8E6] hover:text-[#0F223D] rounded-md cursor-pointer"
                        >
                          {brand}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {RIGHT_NAV_ITEMS.map((item) => (
            <a
              key={item.path}
              href={item.path}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(item.path);
              }}
              className={`block px-3 py-2.5 text-sm rounded-lg ${
                currentPath === item.path
                  ? 'bg-[#FFF8E6] text-[#0F223D] font-bold'
                  : 'text-[#0F223D] font-medium hover:bg-[#F7F9FB]'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
