import { useState } from 'react';
import { LayoutDashboard, LogOut, Pencil, Plus, ShieldCheck, Trash2 } from 'lucide-react';

export type AdminTab =
  | 'leads'
  | 'products'
  | 'categories'
  | 'packages'
  | 'pumps'
  | 'projects'
  | 'blogs'
  | 'contact';

export type EditableCollectionTab = Exclude<AdminTab, 'leads' | 'contact'>;

export type AdminLaunchAction =
  | {
      type: 'create';
      tab: EditableCollectionTab;
      presetCategory?: string;
      presetBrand?: string;
    }
  | {
      type: 'edit';
      tab: EditableCollectionTab;
      itemId: string;
    }
  | {
      type: 'tab';
      tab: AdminTab;
    };

export interface StorefrontAdminActions {
  isAdmin: boolean;
  onCreate: (
    tab: EditableCollectionTab,
    presets?: { presetCategory?: string; presetBrand?: string }
  ) => void;
  onEdit: (tab: EditableCollectionTab, itemId: string) => void;
  onDelete: (tab: EditableCollectionTab, itemId: string, itemLabel?: string) => Promise<void>;
  onOpenTab: (tab: AdminTab) => void;
}

interface StorefrontAdminBarProps {
  username: string | null;
  onOpenAdmin: () => void;
  onLogout: () => void;
}

export function StorefrontAdminBar({
  username,
  onOpenAdmin,
  onLogout,
}: StorefrontAdminBarProps) {
  return (
    <div className="bg-[#0F223D] text-white border-b border-[#F5A600]/45">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2 min-w-0">
          <ShieldCheck className="w-4 h-4 text-[#F5A600] shrink-0" aria-hidden="true" />
          <span className="font-semibold text-[#F5A600] whitespace-nowrap">
            Chế độ Admin ({username || 'Admin'})
          </span>
          <span className="hidden md:inline text-slate-300 truncate">
            · Đang bật nút Thêm / Sửa / Xóa trực tiếp ngay trên giao diện web
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenAdmin}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 font-bold text-[#0F223D] bg-[#F5A600] hover:bg-[#DE9500] rounded-lg transition-colors cursor-pointer"
          >
            <LayoutDashboard className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Mở trang Admin</span>
          </button>
          <button
            type="button"
            onClick={onLogout}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 font-medium text-slate-200 hover:text-white bg-white/10 hover:bg-white/15 rounded-lg transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Đăng xuất</span>
          </button>
        </div>
      </div>
    </div>
  );
}

interface InlineAdminAddButtonProps {
  label: string;
  onClick: () => void;
  variant?: 'primary' | 'secondary';
}

export function InlineAdminAddButton({
  label,
  onClick,
  variant = 'primary',
}: InlineAdminAddButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-bold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] ${
        variant === 'primary'
          ? 'bg-[#0F223D] hover:bg-[#1B365D] text-white border border-[#F5A600]/60 shadow-xs'
          : 'bg-[#FFF8E6] hover:bg-[#FDEFC7] text-[#0F223D] border border-[#F5A600]/70'
      }`}
    >
      <Plus className="w-4 h-4 text-[#F5A600] shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}

interface InlineAdminCardBarProps {
  onEdit: () => void;
  onDelete: () => Promise<void>;
  itemLabel?: string;
  compact?: boolean;
}

export function InlineAdminCardBar({
  onEdit,
  onDelete,
  itemLabel = 'mục này',
  compact = false,
}: InlineAdminCardBarProps) {
  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleConfirmDelete = async () => {
    setDeleting(true);
    try {
      await onDelete();
    } finally {
      setDeleting(false);
      setConfirming(false);
    }
  };

  return (
    <div
      className={`flex items-center justify-between gap-2 bg-[#0F223D]/[0.04] border-b border-[#F5A600]/40 ${
        compact ? 'px-3 py-1.5' : 'px-4 py-2'
      }`}
      onClick={(e) => e.stopPropagation()}
    >
      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0F223D] tracking-tight">
        <ShieldCheck className="w-3.5 h-3.5 text-[#D48D00] shrink-0" aria-hidden="true" />
        <span>Quản trị</span>
      </span>

      {confirming ? (
        <div className="flex items-center gap-1.5">
          <span className="text-[11px] font-semibold text-red-700 hidden sm:inline">Xóa?</span>
          <button
            type="button"
            disabled={deleting}
            onClick={handleConfirmDelete}
            className="px-2.5 py-1 text-[11px] font-bold text-white bg-red-600 hover:bg-red-700 disabled:opacity-60 rounded-md transition-colors cursor-pointer"
          >
            {deleting ? 'Đang xóa...' : 'Xác nhận xóa'}
          </button>
          <button
            type="button"
            disabled={deleting}
            onClick={() => setConfirming(false)}
            className="px-2 py-1 text-[11px] font-semibold text-[#334863] bg-white hover:bg-[#EDF2F7] border border-[#CBD5E1] rounded-md transition-colors cursor-pointer"
          >
            Hủy
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onEdit}
            className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold text-[#0F223D] bg-white hover:bg-[#FFF8E6] border border-[#D4DDE7] hover:border-[#F5A600] rounded-md transition-colors cursor-pointer"
            aria-label={`Sửa ${itemLabel}`}
          >
            <Pencil className="w-3 h-3 text-[#D48D00]" aria-hidden="true" />
            <span>Sửa</span>
          </button>
          <button
            type="button"
            onClick={() => setConfirming(true)}
            className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold text-red-700 bg-white hover:bg-red-50 border border-red-200 hover:border-red-400 rounded-md transition-colors cursor-pointer"
            aria-label={`Xóa ${itemLabel}`}
          >
            <Trash2 className="w-3 h-3" aria-hidden="true" />
            <span>Xóa</span>
          </button>
        </div>
      )}
    </div>
  );
}
