import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationBarProps {
  currentPage: number;
  totalItems: number;
  pageSize: number;
  itemLabel?: string;
  onPageChange: (page: number) => void;
  compact?: boolean;
}

function getVisiblePages(current: number, total: number): Array<number | 'ellipsis'> {
  if (total <= 7) {
    return Array.from({ length: total }, (_, idx) => idx + 1);
  }
  const pages: Array<number | 'ellipsis'> = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);

  if (start > 2) pages.push('ellipsis');
  for (let p = start; p <= end; p++) {
    pages.push(p);
  }
  if (end < total - 1) pages.push('ellipsis');
  pages.push(total);
  return pages;
}

export function PaginationBar({
  currentPage,
  totalItems,
  pageSize,
  itemLabel = 'sản phẩm',
  onPageChange,
  compact = false,
}: PaginationBarProps) {
  if (totalItems === 0) return null;

  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safePage = Math.min(Math.max(1, currentPage), totalPages);
  const startIndex = (safePage - 1) * pageSize + 1;
  const endIndex = Math.min(totalItems, safePage * pageSize);
  const pages = getVisiblePages(safePage, totalPages);

  return (
    <nav
      aria-label="Phân trang danh sách"
      className={`flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#E5EAF0] ${
        compact ? 'pt-4 mt-4' : 'pt-8 mt-10'
      }`}
    >
      <p className="text-xs sm:text-sm text-[#5C6F87] tabular-nums">
        Trang <strong className="text-[#0F223D]">{safePage}</strong> /{' '}
        <strong className="text-[#0F223D]">{totalPages}</strong>
        <span className="mx-2 text-[#CBD5E1]" aria-hidden="true">
          ·
        </span>
        Hiển thị{' '}
        <strong className="text-[#0F223D]">
          {startIndex}–{endIndex}
        </strong>{' '}
        / <strong className="text-[#0F223D]">{totalItems}</strong> {itemLabel}
      </p>

      <div className="flex items-center gap-1.5 flex-wrap justify-center">
        <button
          type="button"
          disabled={safePage <= 1}
          onClick={() => onPageChange(safePage - 1)}
          className="inline-flex items-center gap-1 px-3 h-9 text-xs sm:text-sm font-semibold text-[#0F223D] bg-white hover:bg-[#FFF8E6] border border-[#E5EAF0] rounded-lg transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-white"
          aria-label="Trang trước"
        >
          <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          <span>Trước</span>
        </button>

        {pages.map((entry, index) =>
          entry === 'ellipsis' ? (
            <span
              key={`ellipsis-${index}`}
              className="px-2 text-xs font-semibold text-[#5C6F87] select-none"
              aria-hidden="true"
            >
              …
            </span>
          ) : (
            <button
              key={entry}
              type="button"
              onClick={() => onPageChange(entry)}
              aria-current={entry === safePage ? 'page' : undefined}
              className={`min-w-[36px] h-9 px-2.5 text-xs sm:text-sm font-bold rounded-lg border transition-colors tabular-nums cursor-pointer ${
                entry === safePage
                  ? 'bg-[#0F223D] text-white border-[#0F223D]'
                  : 'bg-white text-[#334863] border-[#E5EAF0] hover:border-[#F5A600] hover:text-[#0F223D]'
              }`}
            >
              {entry}
            </button>
          )
        )}

        <button
          type="button"
          disabled={safePage >= totalPages}
          onClick={() => onPageChange(safePage + 1)}
          className="inline-flex items-center gap-1 px-3 h-9 text-xs sm:text-sm font-semibold text-[#0F223D] bg-white hover:bg-[#FFF8E6] border border-[#E5EAF0] rounded-lg transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-white"
          aria-label="Trang sau"
        >
          <span>Tiếp</span>
          <ChevronRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </nav>
  );
}
