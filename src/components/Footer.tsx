import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { ContactInfo, buildTelUrl, buildZaloUrl } from '../data/pagesData';

interface FooterProps {
  contactInfo: ContactInfo;
  onNavigate: (path: string) => void;
  onOpenQuickQuote: () => void;
}

const FOOTER_LINKS = [
  { path: '/du-toan-chi-phi', label: 'Dự toán chi phí' },
  { path: '/san-pham', label: 'Sản phẩm điện mặt trời' },
  { path: '/lap-dat-tron-goi', label: 'Lắp đặt trọn gói' },
  { path: '/solar-pump', label: 'Solar Pump' },
  { path: '/du-an', label: 'Dự án đã bàn giao' },
  { path: '/blog', label: 'Blog kiến thức' },
  { path: '/gioi-thieu', label: 'Giới thiệu' },
  { path: '/lien-he', label: 'Liên hệ' },
];

export function Footer({ contactInfo, onNavigate, onOpenQuickQuote }: FooterProps) {
  return (
    <footer className="bg-[#0F223D] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-flex items-center gap-2.5 text-lg font-display font-extrabold tracking-tight text-white"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="12" cy="12" r="5" fill="#F5A600" />
                <path
                  d="M12 2V4.5M12 19.5V22M4.93 4.93L6.7 6.7M17.3 17.3L19.07 19.07M2 12H4.5M19.5 12H22M4.93 19.07L6.7 17.3M17.3 6.7L19.07 4.93"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
              <span>AN VUI SOLAR</span>
            </a>
            <p className="text-sm text-slate-300 leading-relaxed max-w-md tracking-[0.01em]">
              AN VUI SOLAR cung cấp giải pháp điện năng lượng mặt trời trọn gói, thiết bị chính hãng đầy đủ
              CO/CQ và dịch vụ thi công chuẩn kỹ thuật cho hộ gia đình, biệt thự và doanh nghiệp Việt.
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={onOpenQuickQuote}
                className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-[#0F223D] bg-[#F5A600] hover:bg-[#DE9500] rounded-lg transition-colors cursor-pointer min-h-[42px]"
              >
                Đăng ký khảo sát miễn phí
              </button>
              <a
                href={buildZaloUrl(contactInfo.zaloPhone)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 rounded-lg transition-colors min-h-[42px]"
              >
                <MessageCircle className="w-4 h-4 text-[#F5A600]" aria-hidden="true" />
                <span>Zalo: {contactInfo.zaloPhone}</span>
              </a>
            </div>
          </div>

          {/* 2-Column Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-display font-bold text-sm text-white tracking-[0.01em]">
              Danh mục trang
            </h3>
            <ul className="grid grid-cols-1 gap-2 text-sm text-slate-300">
              {FOOTER_LINKS.map((item) => (
                <li key={item.path}>
                  <a
                    href={item.path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.path);
                    }}
                    className="hover:text-[#F5A600] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="font-display font-bold text-sm text-white tracking-[0.01em]">
              Liên hệ AN VUI SOLAR
            </h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#F5A600] shrink-0 mt-0.5" aria-hidden="true" />
                <a href={buildTelUrl(contactInfo.hotline)} className="hover:text-[#F5A600] tabular-nums">
                  Hotline kỹ thuật: {contactInfo.hotline} ({contactInfo.workingHours})
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#F5A600] shrink-0 mt-0.5" aria-hidden="true" />
                <a href={`mailto:${contactInfo.email}`} className="hover:text-[#F5A600]">
                  {contactInfo.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#F5A600] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{contactInfo.footerAddress}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} AN VUI SOLAR. Giải pháp điện năng lượng mặt trời trọn gói.</p>
          <p>Bảo hành điện tử minh bạch · Hỗ trợ kỹ thuật toàn quốc.</p>
        </div>
      </div>
    </footer>
  );
}
