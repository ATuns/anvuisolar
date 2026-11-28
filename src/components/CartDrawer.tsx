import { FormEvent, useState } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { formatVnd } from '../data/solarData';

export interface CartItem {
  id: string;
  name: string;
  variantLabel: string;
  priceVnd: number;
  quantity: number;
  categoryLabel: string;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

interface ConfirmedOrder {
  orderCode: string;
  customerName: string;
  phone: string;
  address: string;
  paymentMethod: string;
  totalVnd: number;
  itemCount: number;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [step, setStep] = useState<'cart' | 'checkout' | 'confirmed'>('cart');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Khảo sát mái miễn phí & thanh toán theo tiến độ');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(null);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.priceVnd * item.quantity, 0);
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const handleClose = () => {
    if (step === 'confirmed') {
      setStep('cart');
      setConfirmedOrder(null);
    }
    onClose();
  };

  const handleSubmitOrder = async (e: FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !address.trim()) {
      setErrorMsg('Vui lòng nhập đầy đủ họ tên, số điện thoại và địa chỉ giao/lắp đặt.');
      return;
    }
    setErrorMsg('');
    setSubmitting(true);
    const code = `AVS-${Math.floor(100000 + Math.random() * 900000)}`;
    const itemsSummary = items
      .map((item) => `${item.name} (${item.variantLabel}) x${item.quantity}`)
      .join(' | ');

    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: 'order',
          customerName: customerName.trim(),
          phone: phone.trim(),
          city: address.trim(),
          title: `Đơn hàng ${code} (${totalCount} mục)`,
          subtitle: paymentMethod,
          estimatedPriceVnd: subtotal,
          recommendedEquipment: itemsSummary,
          message: `Địa chỉ: ${address.trim()} · Thanh toán: ${paymentMethod}`,
        }),
      });
      if (!res.ok) {
        const result = await res.json().catch(() => ({}));
        setErrorMsg(result.error || 'Vui lòng kiểm tra lại số điện thoại hợp lệ.');
        return;
      }
      setConfirmedOrder({
        orderCode: code,
        customerName: customerName.trim(),
        phone: phone.trim(),
        address: address.trim(),
        paymentMethod,
        totalVnd: subtotal,
        itemCount: totalCount,
      });
      onClearCart();
      setStep('confirmed');
    } catch {
      setErrorMsg('Không thể kết nối máy chủ để lưu đơn hàng. Vui lòng thử lại.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#0F223D]/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Giỏ hàng AN VUI SOLAR"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-md bg-white h-full flex flex-col shadow-2xl border-l border-[#E5EAF0]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-6 py-4 border-b border-[#E5EAF0] flex items-center justify-between">
          <div>
            <h2 className="font-display font-bold text-lg text-[#0F223D]">
              {step === 'cart' && `Giỏ hàng (${totalCount})`}
              {step === 'checkout' && 'Xác nhận đặt hàng'}
              {step === 'confirmed' && 'Đặt hàng thành công'}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-[#334863] hover:bg-[#F7F9FB] cursor-pointer"
            aria-label="Đóng giỏ hàng"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {step === 'confirmed' && confirmedOrder ? (
            <div className="py-6 space-y-5">
              <div className="flex items-center gap-3 text-[#0F223D]">
                <CheckCircle2 className="w-9 h-9 text-[#F5A600] shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-[#5C6F87]">
                    Mã đơn hàng: {confirmedOrder.orderCode}
                  </p>
                  <h3 className="font-display font-bold text-xl text-[#0F223D]">
                    Đã tiếp nhận yêu cầu
                  </h3>
                </div>
              </div>

              <p className="text-sm text-[#334863] leading-relaxed">
                Cảm ơn <strong>{confirmedOrder.customerName}</strong>. Kỹ sư AN VUI SOLAR sẽ gọi xác nhận
                trong vòng 15 phút (giờ hành chính) để chốt lịch giao thiết bị SolaX hoặc khảo sát thực tế.
              </p>

              <dl className="p-4 rounded-xl bg-[#F7F9FB] border border-[#E5EAF0] space-y-2.5 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-[#5C6F87]">Số điện thoại</dt>
                  <dd className="font-semibold text-[#0F223D] tabular-nums">{confirmedOrder.phone}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#5C6F87]">Địa chỉ</dt>
                  <dd className="font-semibold text-[#0F223D] text-right">{confirmedOrder.address}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#5C6F87]">Thanh toán</dt>
                  <dd className="font-medium text-[#334863] text-right">
                    {confirmedOrder.paymentMethod}
                  </dd>
                </div>
                <div className="pt-2.5 border-t border-[#E5EAF0] flex justify-between gap-4">
                  <dt className="font-semibold text-[#0F223D]">Tổng giá trị ({confirmedOrder.itemCount} mục)</dt>
                  <dd className="font-display font-extrabold text-[#0F223D] tabular-nums">
                    {formatVnd(confirmedOrder.totalVnd)} đ
                  </dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={handleClose}
                className="w-full py-3 px-4 text-sm font-semibold text-[#0F223D] bg-[#F5A600] hover:bg-[#DE9500] rounded-lg transition-colors cursor-pointer min-h-[46px]"
              >
                Tiếp tục khám phá AN VUI SOLAR
              </button>
            </div>
          ) : step === 'checkout' ? (
            <form id="checkout-form" onSubmit={handleSubmitOrder} className="space-y-4">
              <p className="text-xs text-[#5C6F87] leading-relaxed">
                Miễn phí vận chuyển toàn quốc cho đơn thiết bị SolaX từ 10.000.000 đ và miễn phí khảo sát
                mái nhà đối với gói lắp đặt trọn gói.
              </p>

              <div>
                <label htmlFor="order-name" className="block text-sm font-semibold text-[#0F223D] mb-1.5">
                  Họ và tên khách hàng
                </label>
                <input
                  id="order-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Ví dụ: Nguyễn Văn An"
                  className="w-full h-11 px-3.5 text-sm text-[#0F223D] bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg focus:bg-white focus:border-[#F5A600] outline-none"
                />
              </div>

              <div>
                <label htmlFor="order-phone" className="block text-sm font-semibold text-[#0F223D] mb-1.5">
                  Số điện thoại (Zalo)
                </label>
                <input
                  id="order-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Ví dụ: 0912 345 678"
                  className="w-full h-11 px-3.5 text-sm text-[#0F223D] bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg focus:bg-white focus:border-[#F5A600] outline-none tabular-nums"
                />
              </div>

              <div>
                <label htmlFor="order-address" className="block text-sm font-semibold text-[#0F223D] mb-1.5">
                  Địa chỉ giao hàng / lắp đặt
                </label>
                <textarea
                  id="order-address"
                  rows={2}
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Số nhà, đường, quận/huyện, tỉnh/thành phố"
                  className="w-full p-3.5 text-sm text-[#0F223D] bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg focus:bg-white focus:border-[#F5A600] outline-none resize-none"
                />
              </div>

              <div>
                <span className="block text-sm font-semibold text-[#0F223D] mb-2">
                  Hình thức thanh toán
                </span>
                <div className="space-y-2">
                  {[
                    'Khảo sát mái miễn phí & thanh toán theo tiến độ',
                    'Thanh toán khi nhận hàng (COD)',
                    'Chuyển khoản ngân hàng (Xuất hóa đơn VAT)',
                  ].map((method) => (
                    <label
                      key={method}
                      className={`flex items-center gap-3 p-3 rounded-lg border text-sm cursor-pointer transition-colors ${
                        paymentMethod === method
                          ? 'bg-[#FFF8E6] border-[#F5A600] text-[#0F223D] font-medium'
                          : 'bg-white border-[#E5EAF0] text-[#334863]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={method}
                        checked={paymentMethod === method}
                        onChange={() => setPaymentMethod(method)}
                        className="accent-[#0F223D]"
                      />
                      <span>{method}</span>
                    </label>
                  ))}
                </div>
              </div>

              {errorMsg && (
                <p className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                  {errorMsg}
                </p>
              )}
            </form>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16">
              <ShoppingBag className="w-10 h-10 text-[#CBD5E1] mb-3" aria-hidden="true" />
              <p className="font-display font-bold text-[#0F223D]">Giỏ hàng đang trống</p>
              <p className="mt-1.5 text-sm text-[#5C6F87] max-w-xs">
                Hãy chọn thiết bị SolaX chính hãng hoặc tính dự toán kinh phí để thêm gói phù hợp.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-6 px-5 py-2.5 text-sm font-semibold text-[#0F223D] bg-[#F5A600] hover:bg-[#DE9500] rounded-lg cursor-pointer"
              >
                Xem thiết bị SolaX
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#E5EAF0]">
              {items.map((item) => (
                <li key={item.id} className="py-4 first:pt-0">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs text-[#5C6F87]">{item.categoryLabel}</p>
                      <h3 className="font-display font-bold text-sm text-[#0F223D] mt-0.5">
                        {item.name}
                      </h3>
                      <p className="text-xs text-[#5C6F87] mt-0.5">Phiên bản: {item.variantLabel}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.id)}
                      className="p-1.5 text-[#5C6F87] hover:text-red-700 rounded cursor-pointer"
                      aria-label={`Xóa ${item.name} khỏi giỏ hàng`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-3">
                    <div className="inline-flex items-center border border-[#E5EAF0] rounded-lg">
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(item.id, -1)}
                        className="w-8 h-8 inline-flex items-center justify-center text-[#0F223D] hover:bg-[#F7F9FB] cursor-pointer"
                        aria-label="Giảm số lượng"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-8 text-center text-xs font-bold text-[#0F223D] tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        className="w-8 h-8 inline-flex items-center justify-center text-[#0F223D] hover:bg-[#F7F9FB] cursor-pointer"
                        aria-label="Tăng số lượng"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <span className="font-display font-bold text-sm text-[#0F223D] tabular-nums">
                      {formatVnd(item.priceVnd * item.quantity)} đ
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Drawer Footer */}
        {step !== 'confirmed' && items.length > 0 && (
          <div className="px-6 py-4 border-t border-[#E5EAF0] bg-[#FAFBFD] space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#5C6F87]">Tạm tính ({totalCount} mục)</span>
              <span className="font-display font-extrabold text-xl text-[#0F223D] tabular-nums">
                {formatVnd(subtotal)} đ
              </span>
            </div>

            {step === 'cart' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full py-3.5 px-4 text-sm font-semibold text-[#0F223D] bg-[#F5A600] hover:bg-[#DE9500] rounded-lg transition-colors cursor-pointer min-h-[48px]"
              >
                Tiến hành đặt hàng
              </button>
            ) : (
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setStep('cart')}
                  className="px-4 py-3 text-sm font-semibold text-[#0F223D] bg-white hover:bg-[#F7F9FB] border border-[#D4DDE7] rounded-lg cursor-pointer min-h-[46px]"
                >
                  Quay lại
                </button>
                <button
                  type="submit"
                  form="checkout-form"
                  disabled={submitting}
                  className="flex-1 py-3 px-4 text-sm font-semibold text-[#0F223D] bg-[#F5A600] hover:bg-[#DE9500] disabled:opacity-60 rounded-lg transition-colors cursor-pointer min-h-[46px]"
                >
                  {submitting ? 'Đang gửi đơn...' : 'Xác nhận đơn hàng'}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
