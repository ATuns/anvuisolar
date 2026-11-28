import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  ChevronLeft,
  ChevronRight,
  Images,
  Maximize2,
  Minus,
  Pencil,
  Plus,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  CategoryMenuBranch,
  ProductCategory,
  ProductVariant,
  SolarProduct,
  formatVnd,
} from '../data/solarData';
import {
  InlineAdminCardBar,
  StorefrontAdminActions,
} from './InlineAdminControls';
import {
  ProductMedia,
  getCategoryFallbackImage,
  getProductImages,
} from './ProductCatalog';
import { getGoogleDriveFallbackUrl } from '../utils/imageUrl';

interface ProductDetailPageProps {
  product: SolarProduct | null;
  products: SolarProduct[];
  categories: CategoryMenuBranch[];
  onNavigate: (path: string) => void;
  onSelectCategoryBrand: (category: ProductCategory, brand: string | null) => void;
  onViewProductDetail: (product: SolarProduct) => void;
  onAddToCart: (product: SolarProduct, variant: ProductVariant, quantity: number) => void;
  onRequestProductConsult: (product: SolarProduct, variant: ProductVariant) => void;
  adminActions?: StorefrontAdminActions;
}

export function ProductDetailPage({
  product,
  products,
  categories,
  onNavigate,
  onSelectCategoryBrand,
  onViewProductDetail,
  onAddToCart,
  onRequestProductConsult,
  adminActions,
}: ProductDetailPageProps) {
  const [selectedVariantId, setSelectedVariantId] = useState<string>('');
  const [qty, setQty] = useState<number>(1);
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);
  const [lightboxOpen, setLightboxOpen] = useState<boolean>(false);
  const [zoomScale, setZoomScale] = useState<number>(1);
  const [confirmDelete, setConfirmDelete] = useState<boolean>(false);
  const [addedFeedback, setAddedFeedback] = useState<boolean>(false);

  // Reset local state and jump to top of page immediately whenever viewing a different product
  useEffect(() => {
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    if (!product) return;
    setSelectedVariantId(product.variants[0]?.id || '');
    setQty(1);
    setActiveImageIndex(0);
    setLightboxOpen(false);
    setZoomScale(1);
    setConfirmDelete(false);
    setAddedFeedback(false);
  }, [product?.id]);

  const gallery = useMemo(() => {
    if (!product) return [];
    const urls = getProductImages(product);
    if (urls.length > 0) return urls;
    const fallback = getCategoryFallbackImage(product.category);
    return fallback ? [fallback] : [];
  }, [product]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setLightboxOpen(false);
        setZoomScale(1);
      } else if (e.key === 'ArrowRight' && gallery.length > 1) {
        e.preventDefault();
        setActiveImageIndex((idx) => (idx + 1) % gallery.length);
        setZoomScale(1);
      } else if (e.key === 'ArrowLeft' && gallery.length > 1) {
        e.preventDefault();
        setActiveImageIndex((idx) => (idx - 1 + gallery.length) % gallery.length);
        setZoomScale(1);
      } else if (e.key === '+' || e.key === '=') {
        e.preventDefault();
        setZoomScale((z) => Math.min(3, Number((z + 0.5).toFixed(2))));
      } else if (e.key === '-') {
        e.preventDefault();
        setZoomScale((z) => Math.max(1, Number((z - 0.5).toFixed(2))));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen, gallery.length]);

  const activeVariant = useMemo(() => {
    if (!product) return null;
    return (
      product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0] ?? null
    );
  }, [product, selectedVariantId]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    const sameCategoryAndBrand = products.filter(
      (p) =>
        p.id !== product.id &&
        p.category === product.category &&
        p.brand.toLowerCase() === product.brand.toLowerCase()
    );
    const sameCategoryOtherBrand = products.filter(
      (p) =>
        p.id !== product.id &&
        p.category === product.category &&
        p.brand.toLowerCase() !== product.brand.toLowerCase()
    );
    return [...sameCategoryAndBrand, ...sameCategoryOtherBrand].slice(0, 3);
  }, [product, products]);

  if (!product || !activeVariant) {
    return (
      <div className="bg-white py-20 border-b border-[#E5EAF0]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#0F223D]">
            Không tìm thấy sản phẩm
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#5C6F87]">
            Sản phẩm này có thể đã được cập nhật hoặc xóa khỏi danh mục.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('/san-pham/1')}
            className="mt-6 inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#0F223D] bg-[#F5A600] hover:bg-[#DE9500] rounded-lg transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Quay lại danh mục sản phẩm</span>
          </button>
        </div>
      </div>
    );
  }

  const categoryBranch = categories.find((c) => c.id === product.category);
  const categoryDisplayLabel = categoryBranch?.label || product.categoryLabel;
  const safeImageIndex = gallery.length > 0 ? Math.min(activeImageIndex, gallery.length - 1) : 0;

  return (
    <div className="bg-white">
      {/* Breadcrumb Bar */}
      <div className="bg-[#FAFBFD] border-b border-[#E5EAF0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-[#5C6F87]"
          >
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="hover:text-[#0F223D] transition-colors cursor-pointer"
            >
              Trang chủ
            </button>
            <span aria-hidden="true">/</span>
            <button
              type="button"
              onClick={() => onSelectCategoryBrand('all', null)}
              className="hover:text-[#0F223D] transition-colors cursor-pointer"
            >
              Sản phẩm
            </button>
            <span aria-hidden="true">/</span>
            <button
              type="button"
              onClick={() => onSelectCategoryBrand(product.category, null)}
              className="hover:text-[#0F223D] transition-colors cursor-pointer"
            >
              {categoryDisplayLabel}
            </button>
            <span aria-hidden="true">/</span>
            <button
              type="button"
              onClick={() => onSelectCategoryBrand(product.category, product.brand)}
              className="hover:text-[#0F223D] transition-colors cursor-pointer"
            >
              {product.brand}
            </button>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[#0F223D] truncate max-w-[220px] sm:max-w-[360px]">
              {product.name}
            </span>
          </nav>

          <button
            type="button"
            onClick={() => onSelectCategoryBrand(product.category, product.brand)}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0F223D] hover:text-[#D48D00] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Quay lại danh sách {product.brand}</span>
          </button>
        </div>
      </div>

      {/* Main Product Detail Section */}
      <section className="py-10 lg:py-16 border-b border-[#E5EAF0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top Bar: SKU & Inline Admin Actions */}
          <div className="mb-6 pb-4 border-b border-[#E5EAF0] flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[#5C6F87]">
              <span className="font-semibold text-[#0F223D]">{product.brand}</span>
              <span aria-hidden="true">·</span>
              <span>{product.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>Mã SKU: {product.sku}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#0F223D] font-medium">{product.availability}</span>
            </div>

            {adminActions?.isAdmin && (
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => adminActions.onEdit('products', product.id)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#0F223D] bg-[#FFF8E6] hover:bg-[#FDEFC7] border border-[#F5A600] rounded-lg transition-colors cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5 text-[#D48D00]" aria-hidden="true" />
                  <span>Sửa sản phẩm này</span>
                </button>

                {confirmDelete ? (
                  <div className="inline-flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={async () => {
                        await adminActions.onDelete('products', product.id, product.name);
                        setConfirmDelete(false);
                        onSelectCategoryBrand(product.category, null);
                      }}
                      className="px-3 py-2 text-xs sm:text-sm font-bold text-white bg-red-600 hover:bg-red-700 rounded-lg cursor-pointer"
                    >
                      Xác nhận xóa
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDelete(false)}
                      className="px-2.5 py-2 text-xs sm:text-sm font-semibold text-[#334863] bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg cursor-pointer"
                    >
                      Hủy
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-semibold text-red-700 bg-white hover:bg-red-50 border border-red-200 rounded-lg transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Xóa sản phẩm</span>
                  </button>
                )}
              </div>
            )}
          </div>

          {/* 12-Column Product Detail Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left 7 Columns: Gallery & Technical Specifications */}
            <div className="lg:col-span-7 space-y-6">
              {/* Main Image Showcase + Click-to-Zoom */}
              <div className="relative group aspect-[4/3] sm:aspect-[16/11] rounded-2xl overflow-hidden bg-white border border-[#E5EAF0]">
                <button
                  type="button"
                  onClick={() => {
                    setZoomScale(1);
                    setLightboxOpen(true);
                  }}
                  className="w-full h-full block cursor-zoom-in focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#F5A600]"
                  aria-label="Phóng to hình ảnh sản phẩm"
                >
                  <ProductMedia
                    product={product}
                    srcOverride={gallery[safeImageIndex]}
                    paddingClass="p-5 sm:p-8"
                  />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setZoomScale(1);
                    setLightboxOpen(true);
                  }}
                  className="absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0F223D] bg-white/95 hover:bg-[#FFF8E6] border border-[#E5EAF0] hover:border-[#F5A600] rounded-lg shadow-xs transition-colors cursor-pointer"
                  aria-label="Phóng to xem chi tiết ảnh"
                >
                  <Maximize2 className="w-3.5 h-3.5 text-[#D48D00]" aria-hidden="true" />
                  <span>Phóng to</span>
                </button>

                {gallery.length > 1 && (
                  <span className="absolute bottom-3.5 left-3.5 px-2.5 py-1 text-xs font-semibold text-[#0F223D] bg-white/95 border border-[#E5EAF0] rounded-md shadow-xs tabular-nums">
                    {safeImageIndex + 1} / {gallery.length}
                  </span>
                )}

                {gallery.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveImageIndex((idx) => (idx - 1 + gallery.length) % gallery.length)
                      }
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 w-10 h-10 inline-flex items-center justify-center rounded-lg bg-white/95 hover:bg-[#FFF8E6] text-[#0F223D] border border-[#E5EAF0] shadow-xs cursor-pointer transition-colors"
                      aria-label="Ảnh trước"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveImageIndex((idx) => (idx + 1) % gallery.length)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 w-10 h-10 inline-flex items-center justify-center rounded-lg bg-white/95 hover:bg-[#FFF8E6] text-[#0F223D] border border-[#E5EAF0] shadow-xs cursor-pointer transition-colors"
                      aria-label="Ảnh tiếp theo"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </>
                )}
              </div>

              {/* Thumbnail Strip */}
              {gallery.length > 1 && (
                <div className="flex items-center gap-3 overflow-x-auto pb-1">
                  {gallery.map((imgUrl, idx) => {
                    const isCurrent = idx === safeImageIndex;
                    return (
                      <button
                        key={`${imgUrl}-${idx}`}
                        type="button"
                        onClick={() => setActiveImageIndex(idx)}
                        className={`relative w-20 h-16 sm:w-24 sm:h-18 shrink-0 rounded-xl bg-white p-1.5 border overflow-hidden transition-all cursor-pointer ${
                          isCurrent
                            ? 'border-[#F5A600] ring-2 ring-[#F5A600]/40'
                            : 'border-[#E5EAF0] hover:border-[#94A3B8]'
                        }`}
                        aria-label={`Xem ảnh ${idx + 1}`}
                        aria-pressed={isCurrent}
                      >
                        <img
                          src={imgUrl}
                          alt={`${product.name} - ảnh ${idx + 1}`}
                          referrerPolicy="no-referrer"
                          onError={(e) => {
                            const driveFb = getGoogleDriveFallbackUrl(imgUrl);
                            if (driveFb && e.currentTarget.dataset.driveTried !== '1') {
                              e.currentTarget.dataset.driveTried = '1';
                              e.currentTarget.src = driveFb;
                              return;
                            }
                            const catFb = getCategoryFallbackImage(product.category);
                            if (catFb && e.currentTarget.dataset.catTried !== '1') {
                              e.currentTarget.dataset.catTried = '1';
                              e.currentTarget.src = catFb;
                            }
                          }}
                          className="w-full h-full object-contain"
                        />
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Technical Specifications Table */}
              <div className="pt-4">
                <h2 className="font-display font-bold text-lg text-[#0F223D] mb-3">
                  Thông số kỹ thuật tiêu chuẩn
                </h2>
                <dl className="divide-y divide-[#E5EAF0] border-t border-b border-[#E5EAF0] text-sm">
                  {product.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="py-3 flex items-center justify-between gap-4"
                    >
                      <dt className="text-[#5C6F87]">{spec.label}</dt>
                      <dd className="font-semibold text-[#0F223D] text-right tabular-nums">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Right 5 Columns: Product Info, Variants, Quantity & Purchase CTAs */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 bg-[#FAFBFD] border border-[#E5EAF0] rounded-2xl p-6 sm:p-8">
              <p className="text-xs sm:text-sm font-semibold text-[#D48D00]">
                {product.brand} · {product.categoryLabel}
              </p>
              <h1
                className="mt-1.5 font-display font-extrabold text-2xl sm:text-3xl text-[#0F223D] tracking-tight leading-snug"
                style={{ textWrap: 'balance' }}
              >
                {product.name}
              </h1>

              <div className="mt-4 pb-5 border-b border-[#E5EAF0] flex flex-wrap items-baseline gap-2.5">
                <span className="font-display font-extrabold text-2xl sm:text-3xl text-[#0F223D] tabular-nums">
                  {activeVariant.priceVnd > 0
                    ? `${formatVnd(activeVariant.priceVnd)} đ`
                    : 'Liên hệ báo giá'}
                </span>
                <span className="text-xs text-[#5C6F87]">
                  {activeVariant.priceVnd > 0
                    ? 'Đã bao gồm VAT'
                    : 'Giá ưu đãi theo dự án & số lượng'}
                </span>
              </div>

              <div className="mt-5">
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#5C6F87] mb-2">
                  Mô tả chi tiết sản phẩm
                </h2>
                <p className="text-sm text-[#334863] leading-relaxed whitespace-pre-line">
                  {product.description || product.shortDesc}
                </p>
              </div>

              {/* Variants Selector */}
              <div className="mt-6">
                <span className="block text-sm font-semibold text-[#0F223D] mb-2.5">
                  Phiên bản / Đơn vị cung cấp
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {product.variants.map((variant) => {
                    const isSelected = variant.id === activeVariant.id;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => setSelectedVariantId(variant.id)}
                        className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#FFF8E6] border-[#F5A600] text-[#0F223D]'
                            : 'bg-white border-[#E5EAF0] text-[#334863] hover:border-[#CBD5E1]'
                        }`}
                      >
                        <span className="block font-display font-bold text-sm text-[#0F223D]">
                          {variant.label}
                        </span>
                        <span className="block text-xs text-[#5C6F87] mt-0.5 tabular-nums">
                          {variant.priceVnd > 0
                            ? `${formatVnd(variant.priceVnd)} đ`
                            : 'Liên hệ báo giá'}
                        </span>
                      </button>
                    );
                  })}
                </div>
                {activeVariant.specHighlight && (
                  <p className="mt-2.5 text-xs text-[#5C6F87]">
                    Xuất xứ / Ghi chú: {activeVariant.specHighlight}
                  </p>
                )}
              </div>

              {/* Quantity & Warranty */}
              <div className="mt-6 pt-5 border-t border-[#E5EAF0] flex flex-wrap items-center justify-between gap-4">
                {activeVariant.priceVnd > 0 && (
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-[#0F223D]">Số lượng:</span>
                    <div className="inline-flex items-center bg-white border border-[#D4DDE7] rounded-lg">
                      <button
                        type="button"
                        onClick={() => setQty((q) => Math.max(1, q - 1))}
                        className="w-10 h-10 inline-flex items-center justify-center text-[#0F223D] hover:bg-[#F7F9FB] cursor-pointer"
                        aria-label="Giảm số lượng"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-10 text-center text-sm font-bold text-[#0F223D] tabular-nums">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQty((q) => q + 1)}
                        className="w-10 h-10 inline-flex items-center justify-center text-[#0F223D] hover:bg-[#F7F9FB] cursor-pointer"
                        aria-label="Tăng số lượng"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}

                <div className="flex items-center gap-1.5 text-xs font-medium text-[#334863]">
                  <ShieldCheck className="w-4 h-4 text-[#F5A600] shrink-0" aria-hidden="true" />
                  <span>{product.warranty}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-7 space-y-3">
                {activeVariant.priceVnd > 0 ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        onAddToCart(product, activeVariant, qty);
                        setAddedFeedback(true);
                        window.setTimeout(() => setAddedFeedback(false), 1800);
                      }}
                      className={`w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold rounded-lg transition-colors cursor-pointer min-h-[48px] ${
                        addedFeedback
                          ? 'bg-[#0F223D] text-white'
                          : 'bg-[#F5A600] hover:bg-[#DE9500] text-[#0F223D]'
                      }`}
                    >
                      {addedFeedback ? (
                        <>
                          <Check className="w-4 h-4" aria-hidden="true" />
                          <span>Đã thêm vào giỏ hàng</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                          <span>
                            Thêm vào giỏ hàng · {formatVnd(activeVariant.priceVnd * qty)} đ
                          </span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => onRequestProductConsult(product, activeVariant)}
                      className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-[#0F223D] bg-white hover:bg-[#EDF2F7] border border-[#D4DDE7] rounded-lg transition-colors cursor-pointer min-h-[46px]"
                    >
                      Nhận tư vấn phối ghép cho công trình
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => onRequestProductConsult(product, activeVariant)}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-[#0F223D] bg-[#F5A600] hover:bg-[#DE9500] rounded-lg transition-colors cursor-pointer min-h-[48px]"
                  >
                    Nhận báo giá nhanh &amp; tư vấn kỹ thuật
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <section className="bg-[#FAFBFD] py-14 lg:py-20 border-b border-[#E5EAF0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs sm:text-sm font-semibold text-[#D48D00] mb-1">
                  Gợi ý cùng danh mục
                </p>
                <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#0F223D] tracking-tight">
                  Sản phẩm tương tự
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onSelectCategoryBrand(product.category, null)}
                className="text-sm font-semibold text-[#0F223D] hover:text-[#D48D00] transition-colors cursor-pointer self-start sm:self-auto"
              >
                Xem tất cả {categoryDisplayLabel} →
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedProducts.map((item) => {
                const baseVariant = item.variants[0];
                const galleryCount = getProductImages(item).length;
                return (
                  <article
                    key={item.id}
                    className="group flex flex-col justify-between bg-white border border-[#E5EAF0] rounded-xl overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <div>
                      {adminActions?.isAdmin && (
                        <InlineAdminCardBar
                          itemLabel={item.name}
                          onEdit={() => adminActions.onEdit('products', item.id)}
                          onDelete={() => adminActions.onDelete('products', item.id, item.name)}
                        />
                      )}
                      <button
                        type="button"
                        onClick={() => onViewProductDetail(item)}
                        className="relative block w-full aspect-[4/3] bg-white border-b border-[#EEF2F6] overflow-hidden cursor-pointer text-left"
                        aria-label={`Xem chi tiết ${item.name}`}
                      >
                        <ProductMedia product={item} paddingClass="p-3 sm:p-4" />
                        {galleryCount > 1 && (
                          <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-semibold text-[#0F223D] bg-white/95 border border-[#E5EAF0] rounded-md shadow-xs tabular-nums">
                            <Images className="w-3 h-3 text-[#D48D00]" aria-hidden="true" />
                            <span>{galleryCount} ảnh</span>
                          </span>
                        )}
                      </button>

                      <div className="p-5">
                        <div className="flex items-center gap-2 text-xs text-[#5C6F87]">
                          <span className="font-semibold text-[#0F223D]">{item.brand}</span>
                          <span aria-hidden="true">·</span>
                          <span>{item.categoryLabel}</span>
                        </div>
                        <h3 className="mt-2 font-display font-bold text-base sm:text-lg text-[#0F223D] leading-snug">
                          <button
                            type="button"
                            onClick={() => onViewProductDetail(item)}
                            className="text-left hover:text-[#1B365D] transition-colors cursor-pointer"
                          >
                            {item.name}
                          </button>
                        </h3>
                        <p className="mt-1.5 text-sm text-[#334863] line-clamp-2">
                          {item.shortDesc}
                        </p>
                      </div>
                    </div>

                    <div className="px-5 pb-5 pt-4 border-t border-[#E5EAF0] flex items-center justify-between gap-3">
                      <div>
                        <span className="block text-xs text-[#5C6F87]">
                          {baseVariant.priceVnd > 0
                            ? `Giá từ (${baseVariant.label})`
                            : `Đơn vị: ${baseVariant.label}`}
                        </span>
                        <span className="font-display font-extrabold text-base text-[#0F223D] tabular-nums">
                          {baseVariant.priceVnd > 0
                            ? `${formatVnd(baseVariant.priceVnd)} đ`
                            : 'Liên hệ báo giá'}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onViewProductDetail(item)}
                        className="px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#0F223D] bg-[#F5A600] hover:bg-[#DE9500] rounded-lg transition-colors whitespace-nowrap cursor-pointer min-h-[38px]"
                      >
                        Xem chi tiết
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Fullscreen Zoomable Image Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-[60] bg-[#0F223D]/95 backdrop-blur-sm flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label={`Phóng to hình ảnh ${product.name}`}
          onClick={() => {
            setLightboxOpen(false);
            setZoomScale(1);
          }}
        >
          <div
            className="px-4 sm:px-6 py-3.5 border-b border-white/10 flex flex-wrap items-center justify-between gap-3 shrink-0"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0">
              <p className="font-display font-bold text-sm sm:text-base text-white truncate">
                {product.name}
              </p>
              <p className="text-xs text-slate-300">
                Nhấn vào ảnh hoặc dùng nút +/- để phóng to xem chi tiết
                {gallery.length > 1 ? ` · Ảnh ${safeImageIndex + 1}/${gallery.length}` : ''}
              </p>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setZoomScale((z) => Math.max(1, Number((z - 0.5).toFixed(2))))}
                disabled={zoomScale <= 1}
                className="w-9 h-9 inline-flex items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-40 text-white cursor-pointer disabled:cursor-not-allowed"
                aria-label="Thu nhỏ ảnh"
                title="Thu nhỏ (-)"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <span className="min-w-[54px] text-center font-mono text-xs font-bold text-[#F5A600] tabular-nums">
                {Math.round(zoomScale * 100)}%
              </span>
              <button
                type="button"
                onClick={() => setZoomScale((z) => Math.min(3, Number((z + 0.5).toFixed(2))))}
                disabled={zoomScale >= 3}
                className="w-9 h-9 inline-flex items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-40 text-white cursor-pointer disabled:cursor-not-allowed"
                aria-label="Phóng to ảnh"
                title="Phóng to (+)"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setZoomScale(1)}
                disabled={zoomScale === 1}
                className="w-9 h-9 inline-flex items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-40 text-white cursor-pointer disabled:cursor-not-allowed"
                aria-label="Đặt lại kích thước gốc"
                title="Kích thước gốc (100%)"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setLightboxOpen(false);
                  setZoomScale(1);
                }}
                className="ml-1 inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-[#0F223D] bg-[#F5A600] hover:bg-[#DE9500] rounded-lg cursor-pointer"
                aria-label="Đóng chế độ phóng to"
              >
                <X className="w-4 h-4" />
                <span>Đóng</span>
              </button>
            </div>
          </div>

          <div
            className="relative flex-1 overflow-auto flex items-center justify-center p-4 sm:p-8"
            onClick={(e) => e.stopPropagation()}
            onWheel={(e) => {
              if (e.ctrlKey || e.metaKey || Math.abs(e.deltaY) > 0) {
                if (e.deltaY < 0) {
                  setZoomScale((z) => Math.min(3, Number((z + 0.25).toFixed(2))));
                } else {
                  setZoomScale((z) => Math.max(1, Number((z - 0.25).toFixed(2))));
                }
              }
            }}
          >
            {gallery.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setActiveImageIndex((idx) => (idx - 1 + gallery.length) % gallery.length);
                    setZoomScale(1);
                  }}
                  className="fixed left-3 sm:left-6 top-1/2 -translate-y-1/2 z-10 w-11 h-11 inline-flex items-center justify-center rounded-xl bg-white/15 hover:bg-white/25 text-white border border-white/20 cursor-pointer transition-colors"
                  aria-label="Ảnh trước"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveImageIndex((idx) => (idx + 1) % gallery.length);
                    setZoomScale(1);
                  }}
                  className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 z-10 w-11 h-11 inline-flex items-center justify-center rounded-xl bg-white/15 hover:bg-white/25 text-white border border-white/20 cursor-pointer transition-colors"
                  aria-label="Ảnh tiếp theo"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}

            <div
              onClick={() => setZoomScale((z) => (z > 1 ? 1 : 2))}
              style={{
                width: `${Math.round(zoomScale * 100)}%`,
                maxWidth: zoomScale === 1 ? '960px' : 'none',
              }}
              className={`bg-white rounded-xl p-3 sm:p-5 shadow-2xl transition-all duration-200 flex items-center justify-center ${
                zoomScale > 1 ? 'cursor-zoom-out' : 'cursor-zoom-in'
              }`}
            >
              {gallery[safeImageIndex] ? (
                <img
                  src={gallery[safeImageIndex]}
                  alt={`${product.name} - ảnh chi tiết ${safeImageIndex + 1}`}
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    const currentUrl = gallery[safeImageIndex];
                    const driveFb = currentUrl ? getGoogleDriveFallbackUrl(currentUrl) : null;
                    if (driveFb && e.currentTarget.dataset.driveTried !== '1') {
                      e.currentTarget.dataset.driveTried = '1';
                      e.currentTarget.src = driveFb;
                      return;
                    }
                    const fallback = getCategoryFallbackImage(product.category);
                    if (fallback && e.currentTarget.dataset.catTried !== '1') {
                      e.currentTarget.dataset.catTried = '1';
                      e.currentTarget.src = fallback;
                    }
                  }}
                  className="w-full max-h-[75vh] object-contain select-none"
                  style={zoomScale > 1 ? { maxHeight: 'none' } : undefined}
                />
              ) : (
                <div className="w-full max-w-[520px] aspect-[4/3]">
                  <ProductMedia product={product} />
                </div>
              )}
            </div>
          </div>

          {gallery.length > 1 && (
            <div
              className="px-4 py-3 border-t border-white/10 flex items-center justify-center gap-2.5 overflow-x-auto shrink-0"
              onClick={(e) => e.stopPropagation()}
            >
              {gallery.map((imgUrl, idx) => {
                const isCurrent = idx === safeImageIndex;
                return (
                  <button
                    key={`${imgUrl}-lb-${idx}`}
                    type="button"
                    onClick={() => {
                      setActiveImageIndex(idx);
                      setZoomScale(1);
                    }}
                    className={`w-16 h-12 shrink-0 rounded-lg bg-white p-1 border overflow-hidden transition-all cursor-pointer ${
                      isCurrent
                        ? 'border-[#F5A600] ring-2 ring-[#F5A600]'
                        : 'border-white/25 opacity-70 hover:opacity-100'
                    }`}
                    aria-label={`Chọn ảnh ${idx + 1}`}
                  >
                    <img
                      src={imgUrl}
                      alt={`${product.name} - thu nhỏ ${idx + 1}`}
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        const driveFb = getGoogleDriveFallbackUrl(imgUrl);
                        if (driveFb && e.currentTarget.dataset.driveTried !== '1') {
                          e.currentTarget.dataset.driveTried = '1';
                          e.currentTarget.src = driveFb;
                        }
                      }}
                      className="w-full h-full object-contain"
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
