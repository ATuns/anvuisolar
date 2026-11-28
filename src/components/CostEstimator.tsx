import { useMemo, useState } from 'react';
import {
  BatteryCharging,
  Check,
  FileText,
  ShoppingBag,
  Sun,
  Zap,
} from 'lucide-react';
import {
  QUICK_BILL_PRESETS,
  SUN_REGIONS,
  SolarEstimateResult,
  calculateSolarEstimate,
  formatNumber,
  formatVnd,
} from '../data/solarData';

interface CostEstimatorProps {
  onRequestQuote: (estimate: SolarEstimateResult, systemType: 'storage' | 'no-storage', regionLabel: string) => void;
  onAddEstimatedSystemToCart: (estimate: SolarEstimateResult, systemType: 'storage' | 'no-storage') => void;
}

const MIN_BILL = 500_000;
const MAX_BILL = 25_000_000;

export function CostEstimator({
  onRequestQuote,
  onAddEstimatedSystemToCart,
}: CostEstimatorProps) {
  // Default 3,000,000 đ / tháng matching the exact customer example
  const [monthlyBill, setMonthlyBill] = useState<number>(3_000_000);
  const [inputText, setInputText] = useState<string>('3,000,000');
  const [regionId, setRegionId] = useState<string>('standard');
  const [addedSystemType, setAddedSystemType] = useState<'storage' | 'no-storage' | null>(null);

  const selectedRegion = useMemo(
    () => SUN_REGIONS.find((r) => r.id === regionId) ?? SUN_REGIONS[0],
    [regionId]
  );

  const estimate = useMemo(
    () => calculateSolarEstimate(monthlyBill, selectedRegion.sunHours),
    [monthlyBill, selectedRegion.sunHours]
  );

  const handleBillChange = (rawValue: string) => {
    const digitsOnly = rawValue.replace(/[^\d]/g, '');
    if (!digitsOnly) {
      setMonthlyBill(0);
      setInputText('');
      return;
    }
    const parsed = Math.min(200_000_000, parseInt(digitsOnly, 10));
    setMonthlyBill(parsed);
    setInputText(formatVnd(parsed));
  };

  const handlePresetOrSlider = (value: number) => {
    setMonthlyBill(value);
    setInputText(formatVnd(value));
  };

  const sliderProgress = Math.min(
    100,
    Math.max(0, ((Math.min(monthlyBill, MAX_BILL) - MIN_BILL) / (MAX_BILL - MIN_BILL)) * 100)
  );

  const handleAddSystem = (systemType: 'storage' | 'no-storage') => {
    if (estimate.monthlyBillVnd <= 0) return;
    onAddEstimatedSystemToCart(estimate, systemType);
    setAddedSystemType(systemType);
    window.setTimeout(() => {
      setAddedSystemType((current) => (current === systemType ? null : current));
    }, 1800);
  };

  return (
    <section id="du-toan" className="bg-[#F7F9FB] py-16 lg:py-24 border-b border-[#E5EAF0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl mb-10">
          <p className="text-xs sm:text-sm font-semibold text-[#D48D00] mb-2">
            Công cụ tính toán trực tuyến · Dữ liệu chuẩn SolaX Power
          </p>
          <h2
            className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[#0F223D] tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            Dự toán kinh phí lắp đặt điện mặt trời
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#334863] leading-relaxed">
            Nhập hóa đơn tiền điện trung bình hàng tháng của gia đình hoặc doanh nghiệp. Hệ thống tự động
            tính sản lượng tiêu thụ, công suất kWp cần lắp và chi phí trọn gói cho cả hai phương án.
          </p>
        </div>

        {/* Main Single-Elevation Calculator Workspace */}
        <div className="bg-white border border-[#E5EAF0] rounded-2xl overflow-hidden">
          {/* Step 1: Monthly Bill Input + Region Selector */}
          <div className="p-6 sm:p-8 lg:p-10 border-b border-[#E5EAF0]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Bill Input & Slider */}
              <div className="lg:col-span-7 space-y-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <label
                    htmlFor="monthly-bill-input"
                    className="text-sm sm:text-base font-semibold text-[#0F223D]"
                  >
                    Hóa đơn tiền điện trung bình hàng tháng
                  </label>
                  <span className="font-display font-bold text-lg sm:text-xl text-[#0F223D] tabular-nums">
                    {formatVnd(estimate.monthlyBillVnd)}{' '}
                    <span className="text-sm font-medium text-[#5C6F87]">đ / tháng</span>
                  </span>
                </div>

                {/* Formatted Currency Input */}
                <div className="relative flex items-center">
                  <input
                    id="monthly-bill-input"
                    type="text"
                    inputMode="numeric"
                    value={inputText}
                    onChange={(e) => handleBillChange(e.target.value)}
                    placeholder="Nhập số tiền, ví dụ: 3,000,000"
                    className="w-full h-14 pl-5 pr-28 text-xl sm:text-2xl font-display font-bold text-[#0F223D] tabular-nums bg-[#F7F9FB] border border-[#D4DDE7] rounded-xl focus:bg-white focus:border-[#F5A600] focus:ring-2 focus:ring-[#F5A600]/25 outline-none transition-all"
                  />
                  <span className="absolute right-4 text-sm font-medium text-[#5C6F87] pointer-events-none">
                    đ / tháng
                  </span>
                </div>

                {/* Smooth Slider */}
                <div className="pt-1">
                  <input
                    type="range"
                    aria-label="Kéo để chọn hóa đơn tiền điện hàng tháng"
                    min={MIN_BILL}
                    max={MAX_BILL}
                    step={100_000}
                    value={Math.min(MAX_BILL, Math.max(MIN_BILL, monthlyBill))}
                    onChange={(e) => handlePresetOrSlider(Number(e.target.value))}
                    className="w-full solar-slider"
                    style={{
                      background: `linear-gradient(to right, #F5A600 0%, #F5A600 ${sliderProgress}%, #E5EAF0 ${sliderProgress}%, #E5EAF0 100%)`,
                    }}
                  />
                  <div className="mt-2 flex items-center justify-between text-xs text-[#5C6F87] tabular-nums">
                    <span>500,000 đ</span>
                    <span>5,000,000 đ</span>
                    <span>15,000,000 đ</span>
                    <span>25,000,000 đ+</span>
                  </div>
                </div>

                {/* Quick Presets */}
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <span className="text-xs font-medium text-[#5C6F87] mr-1">Chọn nhanh:</span>
                  {QUICK_BILL_PRESETS.map((preset) => {
                    const isActive = monthlyBill === preset.value;
                    return (
                      <button
                        key={preset.value}
                        type="button"
                        onClick={() => handlePresetOrSlider(preset.value)}
                        className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[38px] ${
                          isActive
                            ? 'bg-[#0F223D] text-white'
                            : 'bg-[#F7F9FB] text-[#334863] hover:bg-[#EDF2F7] hover:text-[#0F223D]'
                        }`}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Region / Sun Hours Selector */}
              <div className="lg:col-span-5 lg:pl-8 lg:border-l lg:border-[#E5EAF0] space-y-4">
                <div>
                  <span className="text-sm font-semibold text-[#0F223D] block">
                    Khu vực &amp; số giờ nắng trung bình
                  </span>
                  <p className="text-xs text-[#5C6F87] mt-1">{selectedRegion.note}</p>
                </div>

                <div
                  role="radiogroup"
                  aria-label="Chọn khu vực nắng"
                  className="grid grid-cols-2 gap-2"
                >
                  {SUN_REGIONS.map((region) => {
                    const active = region.id === regionId;
                    return (
                      <button
                        key={region.id}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => setRegionId(region.id)}
                        className={`px-3 py-2.5 text-left rounded-lg border text-xs sm:text-sm font-medium transition-colors duration-150 cursor-pointer min-h-[44px] ${
                          active
                            ? 'bg-[#FFF8E6] border-[#F5A600] text-[#0F223D] font-semibold'
                            : 'bg-white border-[#E5EAF0] text-[#334863] hover:border-[#CBD5E1]'
                        }`}
                      >
                        <span className="block truncate">{region.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="pt-2 text-xs text-[#5C6F87] flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span>Đơn giá điện bình quân: 2,700 đ/kWh</span>
                  <span aria-hidden="true">·</span>
                  <span>Tấm pin chuẩn: 600Wp TOPCon</span>
                </div>
              </div>
            </div>
          </div>

          {/* Step 2: Technical Output Strip (Unboxed, Hairline Vertical Dividers) */}
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E5EAF0] bg-[#FAFBFD] border-b border-[#E5EAF0]">
            <div className="p-6 sm:px-8">
              <p className="text-xs sm:text-sm font-medium text-[#5C6F87]">
                Sản lượng tiêu thụ mỗi tháng (kWh)
              </p>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="font-display font-extrabold text-3xl sm:text-4xl text-[#0F223D] tabular-nums tracking-tight">
                  {formatNumber(estimate.monthlyKwh)}
                </span>
                <span className="text-sm font-semibold text-[#5C6F87]">kWh/tháng</span>
              </div>
              <p className="mt-2 text-xs text-[#5C6F87] tabular-nums">
                Tương đương {formatNumber(estimate.monthlyKwh * 12)} kWh/năm
              </p>
            </div>

            <div className="p-6 sm:px-8">
              <p className="text-xs sm:text-sm font-medium text-[#5C6F87]">
                Công suất cần lắp để tiết kiệm điện mỗi tháng (kWp)
              </p>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="font-display font-extrabold text-3xl sm:text-4xl text-[#D48D00] tabular-nums tracking-tight">
                  {formatNumber(estimate.requiredKwp, 2)}
                </span>
                <span className="text-sm font-semibold text-[#5C6F87]">kWp</span>
              </div>
              <p className="mt-2 text-xs text-[#5C6F87] tabular-nums">
                {estimate.panelCount > 0
                  ? `Cấu hình thực lắp: ${estimate.installedKwp} kWp · ${estimate.panelCount} tấm 600Wp (~${estimate.roofAreaSqm} m² mái)`
                  : 'Nhập hóa đơn tiền điện để tính cấu hình'}
              </p>
            </div>

            <div className="p-6 sm:px-8">
              <p className="text-xs sm:text-sm font-medium text-[#5C6F87]">
                Lượng điện sản sinh khi lắp (kWh)
              </p>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="font-display font-extrabold text-3xl sm:text-4xl text-[#0F223D] tabular-nums tracking-tight">
                  {formatNumber(estimate.generatedKwh)}
                </span>
                <span className="text-sm font-semibold text-[#5C6F87]">kWh/tháng</span>
              </div>
              <p className="mt-2 text-xs text-[#5C6F87] tabular-nums">
                Tiết kiệm ước tính ~{formatVnd(estimate.annualSavingsVnd)} đ/năm
              </p>
            </div>
          </div>

          {/* Step 3: Side-by-Side Cost Comparison (Hệ lưu trữ vs Hệ không lưu trữ) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-[#E5EAF0]">
            {/* Option A: Hệ có lưu trữ (Hybrid SolaX) */}
            <div className="p-6 sm:p-8 lg:p-10 flex flex-col justify-between bg-white">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2.5 text-sm font-semibold text-[#0F223D]">
                    <BatteryCharging className="w-5 h-5 text-[#F5A600] shrink-0" aria-hidden="true" />
                    <span>Dự toán kinh phí cho hệ lưu trữ</span>
                  </div>
                  <span className="text-xs font-semibold text-[#D48D00] whitespace-nowrap">
                    Tự chủ điện 24/7
                  </span>
                </div>

                <div className="mt-4 flex items-baseline gap-2">
                  <span className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[42px] text-[#0F223D] tabular-nums tracking-tight">
                    {formatVnd(estimate.storageCostVnd)}
                  </span>
                  <span className="text-base font-semibold text-[#5C6F87]">VNĐ</span>
                </div>

                <p className="mt-2 text-xs sm:text-sm text-[#5C6F87] tabular-nums">
                  Trọn gói hệ Hybrid SolaX {estimate.installedKwp} kWp · Hoàn vốn dự kiến{' '}
                  <strong className="text-[#0F223D]">~{estimate.paybackStorageYears} năm</strong>
                </p>

              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  disabled={estimate.monthlyBillVnd <= 0}
                  onClick={() => onRequestQuote(estimate, 'storage', selectedRegion.label)}
                  className="flex-1 min-w-[190px] inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#0F223D] bg-[#F5A600] hover:bg-[#DE9500] disabled:opacity-50 rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer min-h-[46px]"
                >
                  <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Nhận báo giá hệ lưu trữ</span>
                </button>

                <button
                  type="button"
                  disabled={estimate.monthlyBillVnd <= 0}
                  onClick={() => handleAddSystem('storage')}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-[#0F223D] bg-[#F7F9FB] hover:bg-[#EDF2F7] border border-[#D4DDE7] disabled:opacity-50 rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer min-h-[46px]"
                >
                  {addedSystemType === 'storage' ? (
                    <>
                      <Check className="w-4 h-4 text-[#0F223D]" aria-hidden="true" />
                      <span>Đã thêm vào giỏ</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                      <span>Thêm vào giỏ</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Option B: Hệ không lưu trữ (Hòa lưới bám tải SolaX) */}
            <div className="p-6 sm:p-8 lg:p-10 flex flex-col justify-between bg-[#FCFDFE]">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2.5 text-sm font-semibold text-[#0F223D]">
                    <Zap className="w-5 h-5 text-[#0F223D] shrink-0" aria-hidden="true" />
                    <span>Dự toán kinh phí cho hệ không lưu trữ</span>
                  </div>
                  <span className="text-xs font-medium text-[#5C6F87] whitespace-nowrap">
                    Hoàn vốn nhanh nhất
                  </span>
                </div>

                <div className="mt-4 flex items-baseline gap-2">
                  <span className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[42px] text-[#0F223D] tabular-nums tracking-tight">
                    {formatVnd(estimate.noStorageCostVnd)}
                  </span>
                  <span className="text-base font-semibold text-[#5C6F87]">VNĐ</span>
                </div>

                <p className="mt-2 text-xs sm:text-sm text-[#5C6F87] tabular-nums">
                  Trọn gói hệ bám tải SolaX {estimate.installedKwp} kWp · Hoàn vốn dự kiến{' '}
                  <strong className="text-[#0F223D]">~{estimate.paybackNoStorageYears} năm</strong>
                </p>

              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  disabled={estimate.monthlyBillVnd <= 0}
                  onClick={() => onRequestQuote(estimate, 'no-storage', selectedRegion.label)}
                  className="flex-1 min-w-[190px] inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0F223D] hover:bg-[#1B365D] disabled:opacity-50 rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer min-h-[46px]"
                >
                  <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Nhận báo giá hệ bám tải</span>
                </button>

                <button
                  type="button"
                  disabled={estimate.monthlyBillVnd <= 0}
                  onClick={() => handleAddSystem('no-storage')}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-[#0F223D] bg-white hover:bg-[#F7F9FB] border border-[#D4DDE7] disabled:opacity-50 rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer min-h-[46px]"
                >
                  {addedSystemType === 'no-storage' ? (
                    <>
                      <Check className="w-4 h-4 text-[#0F223D]" aria-hidden="true" />
                      <span>Đã thêm vào giỏ</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                      <span>Thêm vào giỏ</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Transparent Engineering Footnote */}
          <div className="px-6 sm:px-8 py-4 bg-[#FAFBFD] border-t border-[#E5EAF0] flex flex-wrap items-center justify-between gap-3 text-xs text-[#5C6F87]">
            <div className="flex items-center gap-2">
              <Sun className="w-4 h-4 text-[#F5A600] shrink-0" aria-hidden="true" />
              <span>
                Dự toán bao gồm trọn gói thiết bị SolaX chính hãng, khung giàn nhôm định hình, tủ điện AC/DC và
                nhân công thi công.
              </span>
            </div>
            <span className="tabular-nums font-medium text-[#0F223D]">
              Giảm phát thải ~{formatNumber(estimate.co2ReducedKgYear)} kg CO₂/năm
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
