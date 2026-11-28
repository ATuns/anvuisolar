import { ContactInfo, buildZaloUrl } from '../data/pagesData';

interface FloatingZaloButtonProps {
  contactInfo: ContactInfo;
}

export function FloatingZaloButton({ contactInfo }: FloatingZaloButtonProps) {
  const zaloHref = buildZaloUrl(contactInfo.zaloPhone);

  return (
    <a
      href={zaloHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Liên hệ nhanh qua Zalo ${contactInfo.hotline}`}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 pl-3.5 pr-4 py-2.5 rounded-full bg-[#0068FF] hover:bg-[#0055D4] text-white shadow-lg shadow-[#0068FF]/25 border border-white/20 transition-transform hover:-translate-y-0.5 active:translate-y-0 min-h-[48px]"
    >
      <span className="w-8 h-8 rounded-full bg-white text-[#0068FF] inline-flex items-center justify-center font-display font-extrabold text-[11px] tracking-tight shrink-0">
        Zalo
      </span>
      <span className="flex flex-col leading-tight text-left">
        <span className="text-xs font-bold whitespace-nowrap">
          {contactInfo.zaloButtonLabel || 'Chat Zalo'}
        </span>
        <span className="text-[11px] text-white/90 tabular-nums whitespace-nowrap hidden sm:inline">
          {contactInfo.hotline}
        </span>
      </span>
    </a>
  );
}
