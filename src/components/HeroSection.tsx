import { useState } from 'react';
import { ArrowRight, Calculator, Sun } from 'lucide-react';

interface HeroSectionProps {
  onNavigate: (path: string) => void;
  onOpenQuickQuote: () => void;
}

const HERO_IMAGE_PATH = '/src/assets/images/hero_solar_villa_1795829399195.jpg';

const TRUST_METRICS = [
  { value: '10 năm', label: 'Bảo hành thiết bị chính hãng dài hạn' },
  { value: '98,2%', label: 'Hiệu suất chuyển đổi năng lượng tối ưu' },
  { value: '48 giờ', label: 'Thi công gọn đẹp, bàn giao trọn gói' },
  { value: '1.200+', label: 'Mái nhà & biệt thự đã lắp đặt toàn quốc' },
];

export function HeroSection({ onNavigate, onOpenQuickQuote }: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section className="bg-white border-b border-[#E5EAF0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-2 lg:py-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium text-[#5C6F87] mb-5">
                <span className="text-[#0F223D] font-semibold">AN VUI SOLAR</span>
                <span aria-hidden="true">·</span>
                <span>Giải pháp điện năng lượng mặt trời toàn diện</span>
              </div>

              <h1
                className="font-display font-extrabold text-[#0F223D] tracking-tight leading-[1.12] w-[573px] max-w-full text-[41.73px]"
                style={{
                  width: '573px',
                  fontSize: '41.73px',
                  textWrap: 'balance',
                }}
              >
                Điện mặt trời <span className="text-[#D48D00]">AN VUI SOLAR</span> tối ưu cho ngôi nhà Việt
              </h1>

              <p className="mt-5 text-base sm:text-[17px] leading-relaxed text-[#334863] max-w-[54ch]">
                AN VUI SOLAR là đơn vị chuyên tư vấn, cung cấp thiết bị điện năng lượng mặt trời chính hãng
                và thi công lắp đặt trọn gói cho hộ gia đình, biệt thự và doanh nghiệp. Nhập hóa đơn tiền
                điện hàng tháng để nhận ngay dự toán kinh phí minh bạch cho hệ có lưu trữ và không lưu trữ.
              </p>

              {/* Prominent Primary CTA -> /du-toan-chi-phi + Secondary Link -> /san-pham */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="/du-toan-chi-phi"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/du-toan-chi-phi');
                  }}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-bold text-[#0F223D] bg-[#F5A600] hover:bg-[#DE9500] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[48px] shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F223D]"
                >
                  <Calculator className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Dự toán chi phí ngay</span>
                </a>

                <a
                  href="/san-pham"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/san-pham');
                  }}
                  className="inline-flex items-center gap-2 px-4 py-3 text-sm sm:text-base font-semibold text-[#0F223D] hover:text-[#1B365D] transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[48px] group"
                >
                  <span>Xem sản phẩm</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-[#E5EAF0] flex flex-wrap items-center justify-between gap-4 text-sm text-[#5C6F87]">
              <span>Khảo sát mái thực tế &amp; lên bản vẽ 3D miễn phí trên toàn quốc.</span>
              <button
                type="button"
                onClick={onOpenQuickQuote}
                className="font-semibold text-[#0F223D] underline decoration-[#F5A600] decoration-2 underline-offset-4 hover:text-[#1B365D] whitespace-nowrap cursor-pointer"
              >
                Đặt lịch khảo sát ngay
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative w-full h-full min-h-[280px] sm:min-h-[380px] lg:min-h-[460px] rounded-xl overflow-hidden bg-[#F7F9FB] border border-[#E5EAF0]">
              {!imageError ? (
                <img
                  src={HERO_IMAGE_PATH}
                  alt="Biệt thự hiện đại tại Việt Nam lắp đặt hệ thống pin năng lượng mặt trời của AN VUI SOLAR"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#F7F9FB] to-[#EEF2F6]">
                  <Sun className="w-12 h-12 text-[#F5A600] mb-3" aria-hidden="true" />
                  <p className="font-display font-bold text-[#0F223D]">AN VUI SOLAR</p>
                  <p className="text-sm text-[#5C6F87] mt-1">Giải pháp năng lượng mặt trời chuẩn mực</p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#E5EAF0] grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {TRUST_METRICS.map((metric) => (
            <div key={metric.value} className="space-y-1">
              <div className="font-display font-extrabold text-2xl sm:text-3xl text-[#0F223D] tabular-nums tracking-tight">
                {metric.value}
              </div>
              <p className="text-xs sm:text-sm text-[#5C6F87] leading-snug">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
