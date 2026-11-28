import { Check, ShoppingBag } from 'lucide-react';
import { useState } from 'react';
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

interface PackagesAndProofProps {
  packages: TurnkeyPackage[];
  onAddPackageToCart: (pkg: TurnkeyPackage) => void;
  onConsultPackage: (pkg: TurnkeyPackage) => void;
  adminActions?: StorefrontAdminActions;
}

const ENGINEERING_STANDARDS = [
  {
    index: '01.',
    title: '100% Thiết bị chính hãng đầy đủ CO/CQ',
    desc: 'Tuyển chọn thiết bị đạt chuẩn quốc tế, nguồn gốc xuất xứ rõ ràng và kích hoạt bảo hành điện tử minh bạch trên toàn quốc.',
  },
  {
    index: '02.',
    title: 'Dự toán minh bạch không phát sinh',
    desc: 'Báo giá trọn gói bao gồm tấm pin, Inverter, khung nhôm định hình anodized, cáp DC chống tia UV, tủ điện bảo vệ và nhân công.',
  },
  {
    index: '03.',
    title: 'Thi công thẩm mỹ trong 48 giờ',
    desc: 'Đội ngũ kỹ sư điện giàu kinh nghiệm khảo sát 3D, đi dây âm gọn đẹp, chống thấm tuyệt đối cho mái tôn, mái ngói và mái bê tông.',
  },
  {
    index: '04.',
    title: 'Đồng hành giám sát 24/7 trọn đời',
    desc: 'Theo dõi sản lượng điện theo thời gian thực trên điện thoại, cảnh báo sớm sự cố lưới điện và hỗ trợ kỹ thuật nhanh trong 24 giờ.',
  },
];

export function PackagesAndProof({
  packages,
  onAddPackageToCart,
  onConsultPackage,
  adminActions,
}: PackagesAndProofProps) {
  const [addedPkgId, setAddedPkgId] = useState<string | null>(null);

  const handleAdd = (pkg: TurnkeyPackage) => {
    onAddPackageToCart(pkg);
    setAddedPkgId(pkg.id);
    window.setTimeout(() => {
      setAddedPkgId((curr) => (curr === pkg.id ? null : curr));
    }, 1500);
  };

  return (
    <>
      {/* Section: Turnkey Packages */}
      <section id="goi-lap-dat" className="bg-[#F7F9FB] py-16 lg:py-24 border-b border-[#E5EAF0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-sm font-semibold text-[#D48D00] mb-2">
                Giải pháp trọn gói · Chìa khóa trao tay
              </p>
              <h2
                className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[#0F223D] tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                Các gói lắp đặt SolaX phổ biến nhất
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#334863] leading-relaxed">
                Thiết kế sẵn cấu hình đồng bộ giữa biến tần SolaX, pin lưu trữ Triple Power và tấm pin N-Type
                600Wp giúp tối ưu hiệu suất và tiết kiệm thời gian chọn thiết bị.
              </p>
            </div>

            {adminActions?.isAdmin && (
              <InlineAdminAddButton
                label="Thêm gói lắp đặt"
                onClick={() => adminActions.onCreate('packages')}
              />
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {packages.map((pkg) => {
              const isAdded = addedPkgId === pkg.id;
              return (
                <article
                  key={pkg.id}
                  className={`flex flex-col justify-between rounded-2xl bg-white border overflow-hidden transition-all duration-200 ${
                    pkg.featured
                      ? 'border-[#F5A600] shadow-md'
                      : 'border-[#E5EAF0]'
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
                    <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#5C6F87]">
                      <span>{pkg.systemTypeLabel}</span>
                      <span className="tabular-nums font-semibold text-[#0F223D]">
                        {pkg.capacityKwp} kWp
                      </span>
                    </div>

                    <h3 className="mt-2 font-display font-extrabold text-xl text-[#0F223D]">
                      {pkg.name}
                    </h3>
                    <p className="mt-1 text-sm text-[#5C6F87]">{pkg.monthlyBillRange}</p>

                    <div className="mt-5 pb-5 border-b border-[#E5EAF0]">
                      <div className="flex items-baseline gap-1.5">
                        <span className="font-display font-extrabold text-3xl text-[#0F223D] tabular-nums tracking-tight">
                          {formatVnd(pkg.priceVnd)}
                        </span>
                        <span className="text-sm font-semibold text-[#5C6F87]">đ</span>
                      </div>
                      <p className="mt-1 text-xs text-[#5C6F87] tabular-nums">
                        Sản lượng ước tính: {pkg.monthlyGenerationKwh}
                      </p>
                    </div>

                    {/* Equipment Spec Summary */}
                    <dl className="mt-5 space-y-2.5 text-sm">
                      <div>
                        <dt className="text-xs text-[#5C6F87]">Biến tần SolaX</dt>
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
                      className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-semibold text-[#0F223D] bg-[#F7F9FB] hover:bg-[#EDF2F7] border border-[#E5EAF0] rounded-lg transition-colors cursor-pointer min-h-[44px]"
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-4 h-4" aria-hidden="true" />
                          <span>Đã thêm vào giỏ hàng</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                          <span>Thêm gói vào giỏ hàng</span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section: About An Vui Solar + Attributable Customer Proof */}
      <section id="ve-chung-toi" className="bg-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left: An Vui Solar Engineering Standards */}
            <div className="lg:col-span-5">
              <p className="text-xs sm:text-sm font-semibold text-[#D48D00] mb-2">
                Về AN VUI SOLAR
              </p>
              <h2
                className="font-display font-extrabold text-2xl sm:text-3xl text-[#0F223D] tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                Đặt sự an tâm và hiệu quả đầu tư của gia chủ lên hàng đầu
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#334863] leading-relaxed">
                AN VUI SOLAR đồng hành cùng khách hàng từ khâu khảo sát mái, lập dự toán chi phí minh bạch
                cho tới thi công chuẩn kỹ thuật và bảo trì dài hạn — giúp mỗi công trình vận hành bền bỉ,
                an toàn và tiết kiệm tối đa tiền điện hàng tháng.
              </p>

              <div className="mt-8 space-y-6">
                {ENGINEERING_STANDARDS.map((item) => (
                  <div key={item.index} className="pt-5 border-t border-[#E5EAF0]">
                    <h3 className="font-display font-bold text-base text-[#0F223D]">
                      <span className="text-[#D48D00] mr-2 font-mono">{item.index}</span>
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#5C6F87] leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Attributable Customer Installations */}
            <div className="lg:col-span-7 lg:pl-6">
              <div className="mb-6">
                <p className="text-xs sm:text-sm font-semibold text-[#5C6F87]">
                  Hiệu quả thực tế từ khách hàng đã lắp đặt
                </p>
                <h3 className="mt-1 font-display font-bold text-xl sm:text-2xl text-[#0F223D]">
                  Hóa đơn tiền điện trước và sau khi lắp đặt cùng AN VUI SOLAR
                </h3>
              </div>

              <div className="divide-y divide-[#E5EAF0] border-t border-b border-[#E5EAF0]">
                {CUSTOMER_INSTALLATIONS.map((item) => (
                  <div key={item.id} className="py-6 sm:py-7">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5C6F87]">
                      <span className="font-semibold text-[#0F223D]">{item.systemTitle}</span>
                      <span>
                        {item.location} · {item.installedDate}
                      </span>
                    </div>

                    <p className="mt-3 text-sm sm:text-[15px] text-[#334863] leading-relaxed">
                      &ldquo;{item.quote}&rdquo;
                    </p>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                      <span className="text-sm font-semibold text-[#0F223D]">
                        {item.customerName}
                      </span>
                      <div className="flex items-center gap-3 text-xs sm:text-sm tabular-nums">
                        <span className="text-[#5C6F87] line-through">{item.beforeBill}</span>
                        <span aria-hidden="true" className="text-[#D48D00] font-bold">
                          →
                        </span>
                        <span className="font-display font-bold text-[#0F223D]">
                          còn {item.afterBill}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
