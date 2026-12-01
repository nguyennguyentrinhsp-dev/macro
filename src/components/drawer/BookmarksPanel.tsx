import React from 'react';
import { ArrowUpRight, Bookmark, Trash2 } from 'lucide-react';
import type { BookmarkEntry } from '../../types/book';

interface BookmarksPanelProps {
  bookmarks: BookmarkEntry[];
  onJumpToPage: (page: number) => void;
  onRemoveBookmark: (id: string) => void;
}

export const BookmarksPanel: React.FC<BookmarksPanelProps> = ({
  bookmarks,
  onJumpToPage,
  onRemoveBookmark,
}) => {
  if (bookmarks.length === 0) {
    return (
      <div className="rounded border border-dashed border-[#D4CBB8] bg-[#FBF8F1] p-5 text-center">
        <Bookmark className="mx-auto h-6 w-6 text-[#A09688]" />
        <p className="mt-2 text-xs font-medium text-[#574F46]">
          Chưa có trang nào được đánh dấu.
        </p>
        <p className="mt-1 text-[11px] text-[#8A7F72]">
          Nhấn vào biểu tượng Dấu trang ở góc trên trang sách để lưu lại vị trí cần đọc tiếp.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-2.5">
      {bookmarks.map((bm) => (
        <div
          key={bm.id}
          className="flex items-start justify-between gap-3 rounded border border-[#DED6C6] bg-[#FBF8F1] p-3"
        >
          <button
            type="button"
            onClick={() => onJumpToPage(bm.pageNumber)}
            className="flex-1 text-left cursor-pointer group"
          >
            <div className="flex items-center gap-2 text-[11px] font-semibold text-[#9B1B30]">
              <span className="font-mono tabular-nums">Trang {bm.pageNumber}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-[#7A7064]">{bm.originalPageRange}</span>
            </div>
            <div className="mt-0.5 text-[13px] font-medium text-[#1E1B18] group-hover:text-[#9B1B30]">
              {bm.sectionTitleVi}
            </div>
            <div className="mt-1 text-[10.5px] text-[#8A7F72]">
              Lưu ngày {new Date(bm.createdAt).toLocaleDateString('vi-VN')}
            </div>
          </button>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => onJumpToPage(bm.pageNumber)}
              className="rounded p-1 text-[#9B1B30] hover:bg-[#EFE9DA] cursor-pointer"
              title="Đi tới trang"
            >
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onRemoveBookmark(bm.id)}
              className="rounded p-1 text-[#8A7F72] hover:bg-[#EFE9DA] hover:text-[#9B1B30] cursor-pointer"
              aria-label="Xóa dấu trang"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};
