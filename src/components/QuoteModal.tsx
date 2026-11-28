import { FormEvent, useState } from 'react';
import { Check, CheckCircle2, Copy, MessageCircle, X } from 'lucide-react';
import { ContactInfo, buildZaloUrl } from '../data/pagesData';
import { formatNumber, formatVnd } from '../data/solarData';

export interface QuoteContext {
  title: string;
  subtitle: string;
  monthlyBillVnd?: number;
  monthlyKwh?: number;
  requiredKwp?: number;
  installedKwp?: number;
  estimatedPriceVnd?: number;
  recommendedEquipment?: string;
}

interface QuoteModalProps {
  context: QuoteContext | null;
  contactInfo: ContactInfo;
  onClose: () => void;
}

const ROOF_TYPES = ['Mái tôn', 'Mái ngói', 'Mái bằng bê tông', 'Sân thượng khung giàn'];

export function QuoteModal({ context, contactInfo, onClose }: QuoteModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [roofType, setRoofType] = useState(ROOF_TYPES[0]);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!context) return null;

  const summaryText = [
    `BẢNG DỰ TOÁN SƠ BỘ - AN VUI SOLAR`,
    `Phương án: ${context.title}`,
    context.monthlyBillVnd ? `Hóa đơn hàng tháng: ${formatVnd(context.monthlyBillVnd)} đ/tháng` : null,
    context.monthlyKwh ? `Sản lượng tiêu thụ: ${formatNumber(context.monthlyKwh)} kWh/tháng` : null,
    context.requiredKwp ? `Công suất cần lắp: ${formatNumber(context.requiredKwp, 2)} kWp (Cấu hình ${context.installedKwp} kWp)` : null,
    context.recommendedEquipment ? `Thiết bị đề xuất: ${context.recommendedEquipment}` : null,
    context.estimatedPriceVnd ? `Dự toán kinh phí: ${formatVnd(context.estimatedPriceVnd)} VNĐ` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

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
          source: 'quote',
          customerName: name.trim(),
          phone: phone.trim(),
          city: city.trim(),
          roofType,
          title: context.title,
          subtitle: context.subtitle,
          monthlyBillVnd: context.monthlyBillVnd,
          requiredKwp: context.requiredKwp,
          installedKwp: context.installedKwp,
          estimatedPriceVnd: context.estimatedPriceVnd,
          recommendedEquipment: context.recommendedEquipment,
        }),
      });
      const result = await res.json();
      if (!res.ok) {
        setErrorMsg(result.error || 'Không thể gửi yêu cầu báo giá. Vui lòng kiểm tra lại số điện thoại.');
        return;
      }
      setSubmitted(true);
    } catch {
      setErrorMsg('Không thể kết nối máy chủ. Vui lòng thử lại hoặc nhắn Zalo trực tiếp.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleClose = () => {
    setSubmitted(false);
    setErrorMsg('');
    setName('');
    setPhone('');
    setCity('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F223D]/55 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-lg max-h-[90vh] overflow-y-auto bg-white rounded-2xl border border-[#E5EAF0] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-[#E5EAF0] flex items-center justify-between">
          <h2 id="quote-modal-title" className="font-display font-bold text-lg text-[#0F223D]">
            {submitted ? 'Đã gửi yêu cầu báo giá' : 'Nhận báo giá chi tiết AN VUI SOLAR'}
          </h2>
          <button
            type="button"
            onClick={handleClose}
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-[#334863] hover:bg-[#F7F9FB] cursor-pointer"
            aria-label="Đóng hộp thoại báo giá"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {/* Pre-filled Calculation Summary */}
          <div className="p-4 rounded-xl bg-[#F7F9FB] border border-[#E5EAF0] mb-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-[#D48D00]">{context.subtitle}</p>
                <h3 className="font-display font-bold text-base text-[#0F223D] mt-0.5">
                  {context.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={handleCopySummary}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[#0F223D] bg-white border border-[#E5EAF0] hover:bg-[#EDF2F7] rounded-md whitespace-nowrap cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Đã sao chép' : 'Sao chép'}</span>
              </button>
            </div>

            {(context.estimatedPriceVnd || context.requiredKwp) && (
              <dl className="mt-3 pt-3 border-t border-[#E5EAF0] grid grid-cols-2 gap-3 text-xs sm:text-sm">
                {context.monthlyBillVnd ? (
                  <div>
                    <dt className="text-[#5C6F87]">Hóa đơn điện</dt>
                    <dd className="font-semibold text-[#0F223D] tabular-nums">
                      {formatVnd(context.monthlyBillVnd)} đ/tháng
                    </dd>
                  </div>
                ) : null}
                {context.requiredKwp ? (
                  <div>
                    <dt className="text-[#5C6F87]">Công suất đề xuất</dt>
                    <dd className="font-semibold text-[#0F223D] tabular-nums">
                      {formatNumber(context.requiredKwp, 2)} kWp (lắp {context.installedKwp} kWp)
                    </dd>
                  </div>
                ) : null}
                {context.estimatedPriceVnd ? (
                  <div className="col-span-2 pt-2 border-t border-[#E5EAF0] flex items-baseline justify-between">
                    <dt className="text-[#5C6F87] font-medium">Dự toán kinh phí</dt>
                    <dd className="font-display font-extrabold text-lg text-[#0F223D] tabular-nums">
                      {formatVnd(context.estimatedPriceVnd)} VNĐ
                    </dd>
                  </div>
                ) : null}
              </dl>
            )}
          </div>

          {submitted ? (
            <div className="text-center py-4 space-y-4">
              <CheckCircle2 className="w-11 h-11 text-[#F5A600] mx-auto" aria-hidden="true" />
              <div>
                <h3 className="font-display font-bold text-lg text-[#0F223D]">
                  Cảm ơn {name}, kỹ sư AN VUI SOLAR đã nhận thông tin
                </h3>
                <p className="mt-2 text-sm text-[#334863] leading-relaxed">
                  Chúng tôi sẽ gửi bảng báo giá chi tiết kèm sơ đồ bố trí tấm pin qua số Zalo{' '}
                  <strong className="tabular-nums text-[#0F223D]">{phone}</strong> trong ít phút tới.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-2.5">
                <a
                  href={buildZaloUrl(contactInfo.zaloPhone)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 text-sm font-semibold text-white bg-[#0068FF] hover:bg-[#0055D4] rounded-lg min-h-[46px]"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Nhắn Zalo ngay</span>
                </a>
                <button
                  type="button"
                  onClick={handleClose}
                  className="flex-1 py-3 px-4 text-sm font-semibold text-[#0F223D] bg-[#F5A600] hover:bg-[#DE9500] rounded-lg cursor-pointer min-h-[46px]"
                >
                  Hoàn tất
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="quote-name" className="block text-sm font-semibold text-[#0F223D] mb-1.5">
                    Họ và tên
                  </label>
                  <input
                    id="quote-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Nguyễn Minh Khang"
                    className="w-full h-11 px-3.5 text-sm text-[#0F223D] bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg focus:bg-white focus:border-[#F5A600] outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="quote-phone" className="block text-sm font-semibold text-[#0F223D] mb-1.5">
                    Số điện thoại / Zalo
                  </label>
                  <input
                    id="quote-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="090x xxx xxx"
                    className="w-full h-11 px-3.5 text-sm text-[#0F223D] bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg focus:bg-white focus:border-[#F5A600] outline-none tabular-nums"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="quote-city" className="block text-sm font-semibold text-[#0F223D] mb-1.5">
                  Khu vực / Tỉnh thành lắp đặt
                </label>
                <input
                  id="quote-city"
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Ví dụ: TP. Thủ Đức, TP.HCM hoặc Quận Cầu Giấy, Hà Nội"
                  className="w-full h-11 px-3.5 text-sm text-[#0F223D] bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg focus:bg-white focus:border-[#F5A600] outline-none"
                />
              </div>

              <div>
                <span className="block text-sm font-semibold text-[#0F223D] mb-2">
                  Loại mái nhà dự kiến lắp
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {ROOF_TYPES.map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setRoofType(type)}
                      className={`px-3 py-2 text-xs sm:text-sm font-medium rounded-lg border text-left transition-colors cursor-pointer min-h-[40px] ${
                        roofType === type
                          ? 'bg-[#FFF8E6] border-[#F5A600] text-[#0F223D] font-semibold'
                          : 'bg-white border-[#E5EAF0] text-[#334863] hover:border-[#CBD5E1]'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {errorMsg && (
                <p className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 px-4 text-sm sm:text-base font-semibold text-[#0F223D] bg-[#F5A600] hover:bg-[#DE9500] disabled:opacity-60 rounded-lg transition-colors cursor-pointer min-h-[48px] mt-2"
              >
                {submitting ? 'Đang gửi yêu cầu...' : 'Gửi yêu cầu nhận báo giá miễn phí'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
