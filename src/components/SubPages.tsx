import { FormEvent, useEffect, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calculator,
  Check,
  CheckCircle2,
  Droplets,
  Mail,
  MapPin,
  MessageCircle,
  Pencil,
  Phone,
  ShoppingBag,
  X,
} from 'lucide-react';
import {
  BlogPost,
  ContactInfo,
  ProjectCase,
  SolarPumpSystem,
  buildTelUrl,
  buildZaloUrl,
} from '../data/pagesData';
import {
  CUSTOMER_INSTALLATIONS,
  TurnkeyPackage,
  formatVnd,
} from '../data/solarData';
import {
  InlineAdminAddButton,
  InlineAdminCardBar,
  StorefrontAdminActions,
} from './InlineAdminControls';
import { getGoogleDriveFallbackUrl, normalizeImageUrl } from '../utils/imageUrl';

interface BreadcrumbProps {
  current: string;
  onNavigate: (path: string) => void;
}

export function PageBreadcrumb({ current, onNavigate }: BreadcrumbProps) {
  return (
    <div className="bg-[#FAFBFD] border-b border-[#E5EAF0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-2 text-xs sm:text-sm text-[#5C6F87]">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="hover:text-[#0F223D] transition-colors cursor-pointer"
        >
          Trang chủ
        </button>
        <span aria-hidden="true">/</span>
        <span className="font-semibold text-[#0F223D]">{current}</span>
      </div>
    </div>
  );
}

/* ============================================================================
 * 1. GIỚI THIỆU (/gioi-thieu)
 * ============================================================================ */
interface AboutPageProps {
  onNavigate: (path: string) => void;
  onOpenQuickQuote: () => void;
}

export function AboutPage({ onNavigate, onOpenQuickQuote }: AboutPageProps) {
  const pillars = [
    {
      index: '01.',
      title: 'Tư vấn đúng nhu cầu, thiết bị chính hãng',
      desc: 'AN VUI SOLAR trực tiếp phân phối và lắp đặt trọn bộ thiết bị điện mặt trời đạt chuẩn quốc tế, đầy đủ chứng từ xuất xứ CO/CQ và bảo hành rõ ràng.',
    },
    {
      index: '02.',
      title: 'Kỹ thuật chuẩn mực, dự toán trung thực',
      desc: 'Mọi công trình đều được đo đạc góc nghiêng mái, mô phỏng bóng che và lập bảng dự toán minh bạch trước khi thi công — cam kết không phát sinh chi phí ẩn.',
    },
    {
      index: '03.',
      title: 'Thi công thẩm mỹ trong 48 giờ',
      desc: 'Sử dụng 100% khung nhôm AL6005-T5, bu-lông Inox 304, cáp DC chống tia UV và tủ điện AC/DC chống sét lan truyền đạt chuẩn an toàn điện quốc tế.',
    },
    {
      index: '04.',
      title: 'Bảo hành điện tử & hỗ trợ 24/7',
      desc: 'Đội ngũ kỹ sư theo dõi hiệu suất hệ thống từ xa theo thời gian thực, hỗ trợ xử lý kỹ thuật tận nơi trong vòng 24 giờ và bảo dưỡng định kỳ.',
    },
  ];

  return (
    <div>
      <PageBreadcrumb current="Giới thiệu" onNavigate={onNavigate} />

      <section className="bg-white py-14 lg:py-20 border-b border-[#E5EAF0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <p className="text-xs sm:text-sm font-semibold text-[#D48D00] mb-2">
                  Về AN VUI SOLAR
                </p>
                <h1
                  className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[42px] text-[#0F223D] tracking-tight leading-tight"
                  style={{ textWrap: 'balance' }}
                >
                  Mang năng lượng sạch bền vững và sự an tâm tới từng mái nhà Việt
                </h1>
                <p className="mt-5 text-base text-[#334863] leading-relaxed">
                  AN VUI SOLAR được thành lập bởi đội ngũ kỹ sư điện năng lượng mặt trời có hơn 8 năm kinh
                  nghiệm triển khai thực tế từ nhà phố, biệt thự cho tới trang trại nông nghiệp và doanh
                  nghiệp. Chúng tôi đặt chất lượng thiết bị, tiêu chuẩn thi công an toàn và sự minh bạch chi
                  phí làm giá trị cốt lõi cho từng công trình bàn giao.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('/du-toan-chi-phi')}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#0F223D] bg-[#F5A600] hover:bg-[#DE9500] rounded-lg transition-colors cursor-pointer min-h-[46px]"
                >
                  <Calculator className="w-4 h-4" aria-hidden="true" />
                  <span>Tính dự toán chi phí ngay</span>
                </button>
                <button
                  type="button"
                  onClick={onOpenQuickQuote}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#0F223D] bg-[#F7F9FB] hover:bg-[#EDF2F7] border border-[#E5EAF0] rounded-lg transition-colors cursor-pointer min-h-[46px]"
                >
                  <span>Đặt lịch khảo sát mái miễn phí</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[300px] rounded-2xl overflow-hidden border border-[#E5EAF0] bg-[#F7F9FB]">
                <img
                  src="/src/assets/images/hero_solar_villa_1795829399195.jpg"
                  alt="Công trình điện mặt trời mái nhà do AN VUI SOLAR thiết kế và thi công"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="mt-14 pt-10 border-t border-[#E5EAF0] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {pillars.map((item) => (
              <div key={item.index}>
                <span className="font-mono text-sm font-bold text-[#D48D00]">{item.index}</span>
                <h2 className="mt-2 font-display font-bold text-lg text-[#0F223D]">{item.title}</h2>
                <p className="mt-2 text-sm text-[#5C6F87] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F7F9FB] py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#0F223D] mb-8">
            Khách hàng nói về AN VUI SOLAR
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CUSTOMER_INSTALLATIONS.map((c) => (
              <article
                key={c.id}
                className="bg-white border border-[#E5EAF0] rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs font-semibold text-[#D48D00]">{c.systemTitle}</p>
                  <p className="mt-3 text-sm text-[#334863] leading-relaxed">&ldquo;{c.quote}&rdquo;</p>
                </div>
                <div className="mt-5 pt-4 border-t border-[#E5EAF0]">
                  <p className="font-display font-bold text-sm text-[#0F223D]">{c.customerName}</p>
                  <p className="text-xs text-[#5C6F87] mt-0.5">
                    {c.location} · Giảm từ {c.beforeBill} còn {c.afterBill}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
 * 2. LẮP ĐẶT TRỌN GÓI (/lap-dat-tron-goi)
 * ============================================================================ */
interface TurnkeyPageProps {
  packages: TurnkeyPackage[];
  onNavigate: (path: string) => void;
  onAddPackageToCart: (pkg: TurnkeyPackage) => void;
  onConsultPackage: (pkg: TurnkeyPackage) => void;
  adminActions?: StorefrontAdminActions;
}

export function TurnkeyPage({
  packages,
  onNavigate,
  onAddPackageToCart,
  onConsultPackage,
  adminActions,
}: TurnkeyPageProps) {
  const [addedId, setAddedId] = useState<string | null>(null);

  const steps = [
    { step: '01', title: 'Khảo sát & Tư vấn', desc: 'Đo diện tích mái, hướng nắng và phân tích hóa đơn điện.' },
    { step: '02', title: 'Thiết kế 3D & Dự toán', desc: 'Xuất phương án bố trí tấm pin, chọn hệ SolaX và báo giá trọn gói.' },
    { step: '03', title: 'Thi công trong 48 giờ', desc: 'Lắp đặt khung giàn, tấm pin, biến tần, pin lưu trữ và tủ bảo vệ.' },
    { step: '04', title: 'Nghiệm thu & Bàn giao', desc: 'Cài đặt ứng dụng SolaX Cloud, đo kiểm an toàn và kích hoạt bảo hành.' },
  ];

  const handleAdd = (pkg: TurnkeyPackage) => {
    onAddPackageToCart(pkg);
    setAddedId(pkg.id);
    window.setTimeout(() => setAddedId((c) => (c === pkg.id ? null : c)), 1500);
  };

  return (
    <div>
      <PageBreadcrumb current="Lắp đặt trọn gói" onNavigate={onNavigate} />

      <section className="bg-white py-14 lg:py-20 border-b border-[#E5EAF0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-sm font-semibold text-[#D48D00] mb-2">
                Dịch vụ chìa khóa trao tay · Thiết bị chính hãng SolaX
              </p>
              <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0F223D] tracking-tight">
                Gói lắp đặt điện mặt trời trọn gói
              </h1>
              <p className="mt-3 text-sm sm:text-base text-[#334863] leading-relaxed">
                Giá niêm yết đã bao gồm toàn bộ tấm pin, biến tần SolaX, khung nhôm định hình, tủ điện AC/DC,
                vật tư phụ và nhân công lắp đặt hoàn thiện.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {adminActions?.isAdmin && (
                <InlineAdminAddButton
                  label="Thêm gói lắp đặt"
                  onClick={() => adminActions.onCreate('packages')}
                />
              )}
              <button
                type="button"
                onClick={() => onNavigate('/du-toan-chi-phi')}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#0F223D] bg-[#F5A600] hover:bg-[#DE9500] rounded-lg whitespace-nowrap shrink-0 cursor-pointer min-h-[46px]"
              >
                <Calculator className="w-4 h-4" aria-hidden="true" />
                <span>Tự tính theo hóa đơn của bạn</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {packages.map((pkg) => {
              const isAdded = addedId === pkg.id;
              return (
                <article
                  key={pkg.id}
                  className={`flex flex-col justify-between rounded-2xl bg-white border overflow-hidden ${
                    pkg.featured ? 'border-[#F5A600] shadow-md' : 'border-[#E5EAF0]'
                  }`}
                >
                  <div>
                    {adminActions?.isAdmin && (
                      <InlineAdminCardBar
                        itemLabel={pkg.name}
                        onEdit={() => adminActions.onEdit('packages', pkg.id)}
                        onDelete={() => adminActions.onDelete('packages', pkg.id, pkg.name)}
                      />
                    )}
                    <div className="p-6 sm:p-8 pb-0">
                    <div className="flex items-center justify-between text-xs font-medium text-[#5C6F87]">
                      <span>{pkg.systemTypeLabel}</span>
                      <span className="font-semibold text-[#0F223D] tabular-nums">{pkg.capacityKwp} kWp</span>
                    </div>
                    <h2 className="mt-2 font-display font-extrabold text-xl text-[#0F223D]">{pkg.name}</h2>
                    <p className="mt-1 text-sm text-[#5C6F87]">{pkg.monthlyBillRange}</p>

                    <div className="mt-5 pb-5 border-b border-[#E5EAF0]">
                      <span className="font-display font-extrabold text-3xl text-[#0F223D] tabular-nums">
                        {formatVnd(pkg.priceVnd)} đ
                      </span>
                      <p className="mt-1 text-xs text-[#5C6F87] tabular-nums">
                        Sản lượng ước tính: {pkg.monthlyGenerationKwh}
                      </p>
                    </div>

                    <dl className="mt-5 space-y-2.5 text-sm">
                      <div>
                        <dt className="text-xs text-[#5C6F87]">Biến tần</dt>
                        <dd className="font-semibold text-[#0F223D]">{pkg.inverterModel}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#5C6F87]">Lưu trữ điện</dt>
                        <dd className="font-semibold text-[#0F223D]">{pkg.batterySpec}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#5C6F87]">Hệ tấm pin</dt>
                        <dd className="font-semibold text-[#0F223D]">{pkg.panelSpec}</dd>
                      </div>
                    </dl>

                    <ul className="mt-5 pt-5 border-t border-[#E5EAF0] space-y-2 text-sm text-[#334863]">
                      {pkg.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check className="w-4 h-4 text-[#D48D00] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    </div>
                  </div>

                  <div className="mt-8 space-y-2.5 px-6 sm:px-8 pb-6 sm:pb-8">
                    <button
                      type="button"
                      onClick={() => onConsultPackage(pkg)}
                      className={`w-full py-3 px-4 text-sm font-semibold rounded-lg transition-colors cursor-pointer min-h-[46px] ${
                        pkg.featured
                          ? 'bg-[#F5A600] hover:bg-[#DE9500] text-[#0F223D]'
                          : 'bg-[#0F223D] hover:bg-[#1B365D] text-white'
                      }`}
                    >
                      Nhận báo giá gói {pkg.capacityKwp} kWp
                    </button>
                    <button
                      type="button"
                      onClick={() => handleAdd(pkg)}
                      className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-semibold text-[#0F223D] bg-[#F7F9FB] hover:bg-[#EDF2F7] border border-[#E5EAF0] rounded-lg cursor-pointer min-h-[44px]"
                    >
                      {isAdded ? <Check className="w-4 h-4" /> : <ShoppingBag className="w-4 h-4" />}
                      <span>{isAdded ? 'Đã thêm vào giỏ' : 'Thêm gói vào giỏ hàng'}</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#F7F9FB] py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-extrabold text-2xl text-[#0F223D] mb-8">
            Quy trình lắp đặt trọn gói 4 bước tại AN VUI SOLAR
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((item) => (
              <div key={item.step} className="bg-white border border-[#E5EAF0] rounded-xl p-6">
                <span className="font-mono text-sm font-bold text-[#D48D00]">Bước {item.step}</span>
                <h3 className="mt-2 font-display font-bold text-base text-[#0F223D]">{item.title}</h3>
                <p className="mt-2 text-sm text-[#5C6F87] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
 * 3. SOLAR PUMP (/solar-pump)
 * ============================================================================ */
interface SolarPumpPageProps {
  pumps: SolarPumpSystem[];
  onNavigate: (path: string) => void;
  onAddPumpToCart: (pump: SolarPumpSystem) => void;
  onConsultPump: (pump: SolarPumpSystem) => void;
  adminActions?: StorefrontAdminActions;
}

export function SolarPumpPage({
  pumps,
  onNavigate,
  onAddPumpToCart,
  onConsultPump,
  adminActions,
}: SolarPumpPageProps) {
  const [addedId, setAddedId] = useState<string | null>(null);

  const handleAdd = (pump: SolarPumpSystem) => {
    onAddPumpToCart(pump);
    setAddedId(pump.id);
    window.setTimeout(() => setAddedId((c) => (c === pump.id ? null : c)), 1500);
  };

  return (
    <div>
      <PageBreadcrumb current="Solar Pump" onNavigate={onNavigate} />

      <section className="bg-white py-14 lg:py-20 border-b border-[#E5EAF0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-3xl">
              <p className="text-xs sm:text-sm font-semibold text-[#D48D00] mb-2">
                Giải pháp bơm nước năng lượng mặt trời · Nông nghiệp &amp; Trang trại
              </p>
              <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0F223D] tracking-tight">
                Hệ thống Solar Pump bơm tưới trực tiếp từ nắng
              </h1>
              <p className="mt-4 text-sm sm:text-base text-[#334863] leading-relaxed">
                Không cần kéo điện lưới xa tốn kém, không tốn tiền dầu diesel mỗi vụ tưới. Hệ thống Solar Pump
                chạy trực tiếp bằng tấm pin năng lượng mặt trời và biến tần bơm MPPT tự động vận hành suốt
                những ngày nắng cao điểm.
              </p>
            </div>
            {adminActions?.isAdmin && (
              <InlineAdminAddButton
                label="Thêm bộ Solar Pump"
                onClick={() => adminActions.onCreate('pumps')}
              />
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {pumps.map((pump, idx) => {
              const isAdded = addedId === pump.id;
              return (
                <article
                  key={pump.id}
                  className={`flex flex-col justify-between rounded-2xl bg-white border overflow-hidden ${
                    idx === 1 ? 'border-[#F5A600] shadow-md' : 'border-[#E5EAF0]'
                  }`}
                >
                  <div>
                    {adminActions?.isAdmin && (
                      <InlineAdminCardBar
                        itemLabel={pump.name}
                        onEdit={() => adminActions.onEdit('pumps', pump.id)}
                        onDelete={() => adminActions.onDelete('pumps', pump.id, pump.name)}
                      />
                    )}
                    <div className="p-6 sm:p-8 pb-0">
                    <div className="flex items-center justify-between text-xs text-[#5C6F87]">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-[#0F223D]">
                        <Droplets className="w-4 h-4 text-[#F5A600]" aria-hidden="true" />
                        <span>{pump.powerHp}</span>
                      </span>
                      <span className="tabular-nums">{pump.panelCapacity}</span>
                    </div>

                    <h2 className="mt-2 font-display font-extrabold text-xl text-[#0F223D]">
                      {pump.name}
                    </h2>
                    <p className="mt-1 text-xs text-[#5C6F87] leading-relaxed">{pump.application}</p>

                    <div className="mt-5 pb-5 border-b border-[#E5EAF0]">
                      <span className="font-display font-extrabold text-3xl text-[#0F223D] tabular-nums">
                        {formatVnd(pump.priceVnd)} đ
                      </span>
                      <div className="mt-2 flex items-center gap-3 text-xs font-semibold text-[#0F223D] tabular-nums">
                        <span>Lưu lượng: {pump.dailyWaterFlow}</span>
                        <span aria-hidden="true" className="text-[#CBD5E1]">·</span>
                        <span>{pump.maxHead}</span>
                      </div>
                    </div>

                    <dl className="mt-5 space-y-2.5 text-sm">
                      <div>
                        <dt className="text-xs text-[#5C6F87]">Biến tần bơm</dt>
                        <dd className="font-semibold text-[#0F223D]">{pump.inverterSpec}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#5C6F87]">Hệ tấm pin</dt>
                        <dd className="font-semibold text-[#0F223D]">{pump.panelSpec}</dd>
                      </div>
                    </dl>

                    <ul className="mt-5 pt-5 border-t border-[#E5EAF0] space-y-2 text-sm text-[#334863]">
                      {pump.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2.5">
                          <Check className="w-4 h-4 text-[#D48D00] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                    </div>
                  </div>

                  <div className="mt-8 space-y-2.5 px-6 sm:px-8 pb-6 sm:pb-8">
                    <button
                      type="button"
                      onClick={() => onConsultPump(pump)}
                      className={`w-full py-3 px-4 text-sm font-semibold rounded-lg transition-colors cursor-pointer min-h-[46px] ${
                        idx === 1
                          ? 'bg-[#F5A600] hover:bg-[#DE9500] text-[#0F223D]'
                          : 'bg-[#0F223D] hover:bg-[#1B365D] text-white'
                      }`}
                    >
                      Nhận tư vấn cột áp &amp; báo giá
                    </button>
                    <button
                      type="button"
                      onClick={() => handleAdd(pump)}
                      className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-semibold text-[#0F223D] bg-[#F7F9FB] hover:bg-[#EDF2F7] border border-[#E5EAF0] rounded-lg cursor-pointer min-h-[44px]"
                    >
                      {isAdded ? <Check className="w-4 h-4" /> : <ShoppingBag className="w-4 h-4" />}
                      <span>{isAdded ? 'Đã thêm vào giỏ' : 'Thêm bộ Solar Pump vào giỏ'}</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
 * 4. DỰ ÁN (/du-an)
 * ============================================================================ */
interface ProjectsPageProps {
  projects: ProjectCase[];
  onNavigate: (path: string) => void;
  onOpenQuickQuote: () => void;
  adminActions?: StorefrontAdminActions;
}

export function ProjectsPage({
  projects,
  onNavigate,
  onOpenQuickQuote,
  adminActions,
}: ProjectsPageProps) {
  const [filter, setFilter] = useState<'all' | 'residential' | 'villa' | 'commercial'>('all');

  const visibleProjects = projects.filter(
    (p) => filter === 'all' || p.category === filter
  );

  return (
    <div>
      <PageBreadcrumb current="Dự án" onNavigate={onNavigate} />

      <section className="bg-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-sm font-semibold text-[#D48D00] mb-2">
                Công trình thực tế · Hiệu quả đo lường minh bạch
              </p>
              <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0F223D] tracking-tight">
                Dự án tiêu biểu AN VUI SOLAR đã bàn giao
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {adminActions?.isAdmin && (
                <InlineAdminAddButton
                  label="Thêm dự án"
                  onClick={() => adminActions.onCreate('projects')}
                />
              )}
              <button
                type="button"
                onClick={onOpenQuickQuote}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#0F223D] bg-[#F5A600] hover:bg-[#DE9500] rounded-lg whitespace-nowrap shrink-0 cursor-pointer min-h-[46px]"
              >
                <span>Đăng ký khảo sát cho công trình của bạn</span>
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 mb-10">
            {[
              { id: 'all', label: 'Tất cả dự án' },
              { id: 'villa', label: 'Biệt thự' },
              { id: 'residential', label: 'Hộ gia đình' },
              { id: 'commercial', label: 'Kinh doanh & Nông nghiệp' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id as typeof filter)}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors cursor-pointer min-h-[40px] ${
                  filter === tab.id
                    ? 'bg-[#0F223D] text-white'
                    : 'bg-[#F7F9FB] text-[#334863] hover:bg-[#EDF2F7]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {visibleProjects.map((proj) => (
              <article
                key={proj.id}
                className="bg-white border border-[#E5EAF0] rounded-2xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {adminActions?.isAdmin && (
                    <InlineAdminCardBar
                      itemLabel={proj.title}
                      onEdit={() => adminActions.onEdit('projects', proj.id)}
                      onDelete={() => adminActions.onDelete('projects', proj.id, proj.title)}
                    />
                  )}
                  <div className="aspect-[16/10] bg-[#F4F6F9] overflow-hidden">
                    <img
                      src={normalizeImageUrl(proj.image)}
                      alt={proj.title}
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        const driveFb = getGoogleDriveFallbackUrl(proj.image);
                        if (driveFb && e.currentTarget.dataset.driveTried !== '1') {
                          e.currentTarget.dataset.driveTried = '1';
                          e.currentTarget.src = driveFb;
                        }
                      }}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C6F87]">
                      <span className="font-semibold text-[#D48D00]">{proj.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{proj.location}</span>
                      <span aria-hidden="true">·</span>
                      <span>{proj.completedDate}</span>
                    </div>

                    <h2 className="mt-2 font-display font-bold text-xl text-[#0F223D]">
                      {proj.title}
                    </h2>
                    <p className="mt-2 text-sm text-[#334863] leading-relaxed">{proj.summary}</p>
                    <p className="mt-3 text-xs text-[#5C6F87]">
                      <strong className="text-[#0F223D]">Cấu hình:</strong> {proj.equipment}
                    </p>
                  </div>
                </div>

                <div className="px-6 py-4 bg-[#FAFBFD] border-t border-[#E5EAF0] flex flex-wrap items-center justify-between gap-3 text-sm tabular-nums">
                  <span className="font-semibold text-[#0F223D]">Công suất: {proj.capacityKwp}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-[#5C6F87] line-through">{proj.beforeBill}</span>
                    <span className="text-[#D48D00] font-bold">→</span>
                    <span className="font-display font-bold text-[#0F223D]">{proj.afterBill}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
 * 5. BLOG (/blog)
 * ============================================================================ */
interface BlogPageProps {
  blogs: BlogPost[];
  onNavigate: (path: string) => void;
  adminActions?: StorefrontAdminActions;
}

export function BlogPage({ blogs, onNavigate, adminActions }: BlogPageProps) {
  const [category, setCategory] = useState<'all' | 'guide' | 'solax' | 'savings'>('all');
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  useEffect(() => {
    if (!activePost) return;
    const latest = blogs.find((b) => b.id === activePost.id);
    if (!latest) {
      setActivePost(null);
    } else if (latest !== activePost) {
      setActivePost(latest);
    }
  }, [blogs, activePost]);

  const visiblePosts = blogs.filter((p) => category === 'all' || p.category === category);

  return (
    <div>
      <PageBreadcrumb current="Blog" onNavigate={onNavigate} />

      <section className="bg-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-sm font-semibold text-[#D48D00] mb-2">
                Kiến thức điện mặt trời · Cẩm nang chọn thiết bị
              </p>
              <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0F223D] tracking-tight">
                Blog &amp; Kinh nghiệm lắp đặt điện mặt trời
              </h1>
            </div>
            {adminActions?.isAdmin && (
              <InlineAdminAddButton
                label="Thêm bài viết"
                onClick={() => adminActions.onCreate('blogs')}
              />
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 mb-10">
            {[
              { id: 'all', label: 'Tất cả bài viết' },
              { id: 'guide', label: 'Kinh nghiệm lắp đặt' },
              { id: 'solax', label: 'Kỹ thuật SolaX' },
              { id: 'savings', label: 'Tối ưu tiền điện' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCategory(tab.id as typeof category)}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors cursor-pointer min-h-[40px] ${
                  category === tab.id
                    ? 'bg-[#0F223D] text-white'
                    : 'bg-[#F7F9FB] text-[#334863] hover:bg-[#EDF2F7]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {visiblePosts.map((post) => (
              <article
                key={post.id}
                className="bg-white border border-[#E5EAF0] rounded-2xl overflow-hidden flex flex-col justify-between hover:border-[#CBD5E1] transition-colors"
              >
                <div>
                  {adminActions?.isAdmin && (
                    <InlineAdminCardBar
                      itemLabel={post.title}
                      onEdit={() => adminActions.onEdit('blogs', post.id)}
                      onDelete={() => adminActions.onDelete('blogs', post.id, post.title)}
                    />
                  )}
                  <div className="p-6 sm:p-8 pb-0">
                    <div className="flex items-center gap-2 text-xs text-[#5C6F87]">
                      <span className="font-semibold text-[#D48D00]">{post.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{post.publishedAt}</span>
                      <span aria-hidden="true">·</span>
                      <span>{post.readTime}</span>
                    </div>

                    <h2 className="mt-3 font-display font-bold text-xl text-[#0F223D] leading-snug">
                      <button
                        type="button"
                        onClick={() => setActivePost(post)}
                        className="text-left hover:text-[#1B365D] cursor-pointer"
                      >
                        {post.title}
                      </button>
                    </h2>

                    <p className="mt-3 text-sm text-[#334863] leading-relaxed">{post.excerpt}</p>
                  </div>
                </div>

                <div className="mt-6 mx-6 sm:mx-8 pb-6 sm:pb-8 pt-4 border-t border-[#E5EAF0]">
                  <button
                    type="button"
                    onClick={() => setActivePost(post)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F223D] hover:text-[#D48D00] transition-colors cursor-pointer"
                  >
                    <BookOpen className="w-4 h-4" aria-hidden="true" />
                    <span>Đọc bài viết</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Readable Article Modal */}
      {activePost && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F223D]/55 backdrop-blur-[2px] p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="blog-modal-title"
          onClick={() => setActivePost(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-white rounded-2xl border border-[#E5EAF0] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-white/95 backdrop-blur-sm px-6 py-4 border-b border-[#E5EAF0] flex items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-[#5C6F87]">
                <span className="font-semibold text-[#D48D00]">{activePost.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{activePost.publishedAt}</span>
                <span aria-hidden="true">·</span>
                <span>{activePost.readTime}</span>
              </div>
              <div className="flex items-center gap-2">
                {adminActions?.isAdmin && (
                  <button
                    type="button"
                    onClick={() => adminActions.onEdit('blogs', activePost.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0F223D] bg-[#FFF8E6] hover:bg-[#FDEFC7] border border-[#F5A600] rounded-lg transition-colors cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5 text-[#D48D00]" aria-hidden="true" />
                    <span>Sửa bài viết</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setActivePost(null)}
                  className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-[#334863] hover:bg-[#F7F9FB] cursor-pointer"
                  aria-label="Đóng bài viết"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <h2
                id="blog-modal-title"
                className="font-display font-extrabold text-2xl sm:text-3xl text-[#0F223D] leading-tight"
              >
                {activePost.title}
              </h2>
              <p className="text-base text-[#334863] leading-relaxed font-medium">
                {activePost.excerpt}
              </p>

              <div className="space-y-5 pt-4 border-t border-[#E5EAF0]">
                {activePost.sections.map((sec) => (
                  <div key={sec.heading}>
                    <h3 className="font-display font-bold text-lg text-[#0F223D]">{sec.heading}</h3>
                    <p className="mt-2 text-sm sm:text-base text-[#334863] leading-relaxed">
                      {sec.content}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-6 border-t border-[#E5EAF0] flex flex-wrap items-center justify-between gap-4">
                <p className="text-sm text-[#5C6F87]">Muốn kiểm tra ngay chi phí cho ngôi nhà của bạn?</p>
                <button
                  type="button"
                  onClick={() => {
                    setActivePost(null);
                    onNavigate('/du-toan-chi-phi');
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#0F223D] bg-[#F5A600] hover:bg-[#DE9500] rounded-lg cursor-pointer"
                >
                  <Calculator className="w-4 h-4" aria-hidden="true" />
                  <span>Mở công cụ dự toán</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
 * 6. LIÊN HỆ (/lien-he)
 * ============================================================================ */
interface ContactPageProps {
  contactInfo: ContactInfo;
  onNavigate: (path: string) => void;
  adminActions?: StorefrontAdminActions;
}

export function ContactPage({ contactInfo, onNavigate, adminActions }: ContactPageProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setErrorMsg('');
    setSubmitting(true);
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: 'contact',
          customerName: name.trim(),
          phone: phone.trim(),
          city: city.trim(),
          title: 'Yêu cầu tư vấn từ trang Liên hệ',
          message: message.trim(),
        }),
      });
      const result = await res.json();
      if (!res.ok) {
        setErrorMsg(result.error || 'Vui lòng kiểm tra lại họ tên và số điện thoại hợp lệ.');
        return;
      }
      setSent(true);
    } catch {
      setErrorMsg('Không thể kết nối máy chủ. Vui lòng thử lại hoặc nhắn Zalo trực tiếp.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <PageBreadcrumb current="Liên hệ" onNavigate={onNavigate} />

      <section className="bg-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs sm:text-sm font-semibold text-[#D48D00] mb-2">
                  Hỗ trợ kỹ thuật &amp; Báo giá toàn quốc
                </p>
                <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0F223D] tracking-tight">
                  Liên hệ AN VUI SOLAR
                </h1>
                <p className="mt-3 text-sm sm:text-base text-[#334863] leading-relaxed">
                  Đội ngũ kỹ sư AN VUI SOLAR luôn sẵn sàng tư vấn miễn phí về thiết bị, phương án lắp đặt
                  mái nhà hoặc hệ thống Solar Pump tưới nông nghiệp.
                </p>
                {adminActions?.isAdmin && (
                  <button
                    type="button"
                    onClick={() => adminActions.onOpenTab('contact')}
                    className="mt-4 inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-bold text-[#0F223D] bg-[#FFF8E6] hover:bg-[#FDEFC7] border border-[#F5A600] rounded-lg transition-colors cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5 text-[#D48D00]" aria-hidden="true" />
                    <span>Sửa thông tin liên hệ &amp; Zalo</span>
                  </button>
                )}
              </div>

              <div className="space-y-4 pt-4 border-t border-[#E5EAF0] text-sm">
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#F5A600] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#0F223D]">Hotline kỹ thuật</p>
                    <a
                      href={buildTelUrl(contactInfo.hotline)}
                      className="text-[#334863] hover:text-[#0F223D] tabular-nums"
                    >
                      {contactInfo.hotline} ({contactInfo.workingHours})
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MessageCircle className="w-5 h-5 text-[#0068FF] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#0F223D]">Zalo tư vấn nhanh</p>
                    <a
                      href={buildZaloUrl(contactInfo.zaloPhone)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#0068FF] hover:underline font-medium tabular-nums"
                    >
                      <span>zalo.me/{contactInfo.zaloPhone}</span>
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#F5A600] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#0F223D]">Email tiếp nhận hồ sơ</p>
                    <a href={`mailto:${contactInfo.email}`} className="text-[#334863] hover:text-[#0F223D]">
                      {contactInfo.email}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#F5A600] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#0F223D]">Showroom &amp; Kho thiết bị AN VUI SOLAR</p>
                    <p className="text-[#334863]">
                      {contactInfo.addressMain}
                      {contactInfo.addressBranch ? (
                        <>
                          <br />
                          {contactInfo.addressBranch}
                        </>
                      ) : null}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-[#FAFBFD] border border-[#E5EAF0] rounded-2xl p-6 sm:p-8">
                {sent ? (
                  <div className="py-10 text-center space-y-4">
                    <CheckCircle2 className="w-12 h-12 text-[#F5A600] mx-auto" aria-hidden="true" />
                    <h2 className="font-display font-bold text-2xl text-[#0F223D]">
                      Cảm ơn {name}, yêu cầu của bạn đã được gửi
                    </h2>
                    <p className="text-sm text-[#334863] max-w-md mx-auto">
                      Kỹ sư AN VUI SOLAR sẽ liên hệ qua số{' '}
                      <strong className="tabular-nums text-[#0F223D]">{phone}</strong> trong ít phút tới.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-3">
                      <a
                        href={buildZaloUrl(contactInfo.zaloPhone)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0068FF] hover:bg-[#0055D4] rounded-lg"
                      >
                        <MessageCircle className="w-4 h-4" aria-hidden="true" />
                        <span>Chat Zalo ngay</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setSent(false);
                          setName('');
                          setPhone('');
                          setCity('');
                          setMessage('');
                        }}
                        className="px-5 py-2.5 text-sm font-semibold text-[#0F223D] bg-[#F5A600] hover:bg-[#DE9500] rounded-lg cursor-pointer"
                      >
                        Gửi yêu cầu khác
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <h2 className="font-display font-bold text-xl text-[#0F223D] mb-2">
                      Gửi yêu cầu tư vấn &amp; khảo sát miễn phí
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="c-name" className="block text-sm font-semibold text-[#0F223D] mb-1.5">
                          Họ và tên
                        </label>
                        <input
                          id="c-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Nguyễn Văn An"
                          className="w-full h-11 px-3.5 text-sm text-[#0F223D] bg-white border border-[#D4DDE7] rounded-lg focus:border-[#F5A600] outline-none"
                        />
                      </div>
                      <div>
                        <label htmlFor="c-phone" className="block text-sm font-semibold text-[#0F223D] mb-1.5">
                          Số điện thoại / Zalo
                        </label>
                        <input
                          id="c-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="090x xxx xxx"
                          className="w-full h-11 px-3.5 text-sm text-[#0F223D] bg-white border border-[#D4DDE7] rounded-lg focus:border-[#F5A600] outline-none tabular-nums"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="c-city" className="block text-sm font-semibold text-[#0F223D] mb-1.5">
                        Khu vực lắp đặt
                      </label>
                      <input
                        id="c-city"
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="Quận/Huyện, Tỉnh/Thành phố"
                        className="w-full h-11 px-3.5 text-sm text-[#0F223D] bg-white border border-[#D4DDE7] rounded-lg focus:border-[#F5A600] outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="c-msg" className="block text-sm font-semibold text-[#0F223D] mb-1.5">
                        Nhu cầu tư vấn
                      </label>
                      <textarea
                        id="c-msg"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Ví dụ: Hóa đơn điện nhà tôi khoảng 4 triệu/tháng, muốn tư vấn hệ có lưu trữ..."
                        className="w-full p-3.5 text-sm text-[#0F223D] bg-white border border-[#D4DDE7] rounded-lg focus:border-[#F5A600] outline-none resize-none"
                      />
                    </div>

                    {errorMsg && (
                      <p className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                        {errorMsg}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full py-3.5 px-5 text-sm sm:text-base font-semibold text-[#0F223D] bg-[#F5A600] hover:bg-[#DE9500] disabled:opacity-60 rounded-lg transition-colors cursor-pointer min-h-[48px]"
                    >
                      {submitting ? 'Đang gửi yêu cầu...' : 'Gửi yêu cầu tư vấn ngay'}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
