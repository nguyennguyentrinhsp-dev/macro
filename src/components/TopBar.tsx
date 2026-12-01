import React from 'react';
import { BookOpen, Highlighter, StickyNote, BookMarked, GraduationCap, Search, Sparkles, Menu } from 'lucide-react';

export type DrawerTab =
  | 'toc'
  | 'highlights'
  | 'notes'
  | 'bookmarks'
  | 'terminology'
  | 'review'
  | 'ai';

interface TopBarProps {
  activeTab: DrawerTab | null;
  onSelectTab: (tab: DrawerTab) => void;
  onOpenSearch: () => void;
  highlightCount: number;
  noteCount: number;
}

export const TopBar: React.FC<TopBarProps> = ({
  activeTab,
  onSelectTab,
  onOpenSearch,
  highlightCount,
  noteCount,
}) => {
  const navItems: { id: DrawerTab; label: string; count?: number }[] = [
    { id: 'toc', label: 'Mục lục' },
    { id: 'highlights', label: 'Đánh dấu', count: highlightCount },
    { id: 'notes', label: 'Ghi chú', count: noteCount },
    { id: 'terminology', label: 'Thuật ngữ' },
    { id: 'review', label: 'Ôn tập' },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-[#DED6C6] bg-[#FBF8F1]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => onSelectTab('toc')}
          className="font-editorial-display flex items-center gap-2 text-lg font-bold tracking-tight text-[#1E1B18] whitespace-nowrap shrink-0 hover:text-[#9B1B30] transition-colors cursor-pointer"
        >
          <BookOpen className="h-4 w-4 text-[#9B1B30] shrink-0" />
          <span>Mười Nguyên lý Kinh tế học</span>
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Công cụ học tập"
          className="hidden md:flex items-center gap-6 text-[13px] font-medium text-[#574F46]"
        >
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#9B1B30] font-semibold'
                    : 'hover:text-[#1E1B18]'
                }`}
              >
                <span>{item.label}</span>
                {typeof item.count === 'number' && item.count > 0 && (
                  <span className="ml-1.5 font-mono text-[11px] tabular-nums text-[#8A7F72]">
                    ({item.count})
                  </span>
                )}
                {isActive && (
                  <span className="absolute inset-x-0 -bottom-[17px] h-[2px] bg-[#9B1B30]" />
                )}
              </button>
            );
          })}
          <button
            type="button"
            onClick={onOpenSearch}
            className="flex items-center gap-1.5 py-1 whitespace-nowrap shrink-0 text-[#574F46] hover:text-[#1E1B18] transition-colors cursor-pointer"
            title="Tìm kiếm toàn chương (Ctrl+K)"
          >
            <Search className="h-3.5 w-3.5" />
            <span>Tìm kiếm</span>
          </button>
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Drawer Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#DED6C6] text-[#1E1B18] hover:bg-[#F3EFE4] cursor-pointer"
            aria-label="Tìm kiếm"
          >
            <Search className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => onSelectTab('toc')}
            className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#DED6C6] text-[#1E1B18] hover:bg-[#F3EFE4] cursor-pointer"
            aria-label="Mở bảng học tập"
          >
            <Menu className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => onSelectTab('ai')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              activeTab === 'ai'
                ? 'bg-[#7A1425] text-white'
                : 'bg-[#9B1B30] text-white hover:bg-[#7A1425]'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Trợ lý AI</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export const DRAWER_TAB_META: {
  id: DrawerTab;
  label: string;
  icon: React.FC<{ className?: string }>;
}[] = [
  { id: 'toc', label: 'Mục lục', icon: BookOpen },
  { id: 'highlights', label: 'Đánh dấu', icon: Highlighter },
  { id: 'notes', label: 'Ghi chú', icon: StickyNote },
  { id: 'bookmarks', label: 'Dấu trang', icon: BookMarked },
  { id: 'terminology', label: 'Thuật ngữ', icon: GraduationCap },
  { id: 'review', label: 'Ôn tập', icon: BookOpen },
  { id: 'ai', label: 'Trợ lý AI', icon: Sparkles },
];
