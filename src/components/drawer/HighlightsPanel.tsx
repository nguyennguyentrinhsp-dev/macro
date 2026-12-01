import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Palette, Search, StickyNote, Sparkles, Trash2 } from 'lucide-react';
import { getSectionById } from '../../data/chapter1';
import type { HighlightColorConfig, HighlightColorKey, TextHighlight } from '../../types/book';

interface HighlightsPanelProps {
  highlights: TextHighlight[];
  palette: Record<HighlightColorKey, HighlightColorConfig>;
  onJumpToHighlight: (hl: TextHighlight) => void;
  onChangeColor: (id: string, color: HighlightColorKey) => void;
  onUpdateColorConfig: (key: HighlightColorKey, updates: Partial<HighlightColorConfig>) => void;
  onAttachNote: (hl: TextHighlight) => void;
  onAskAi: (hl: TextHighlight) => void;
  onRemove: (id: string) => void;
}

export const HighlightsPanel: React.FC<HighlightsPanelProps> = ({
  highlights,
  palette,
  onJumpToHighlight,
  onChangeColor,
  onUpdateColorConfig,
  onAttachNote,
  onAskAi,
  onRemove,
}) => {
  const [filterColor, setFilterColor] = useState<'all' | HighlightColorKey>('all');
  const [query, setQuery] = useState('');
  const [showColorCustomizer, setShowColorCustomizer] = useState(false);

  const colorKeys: HighlightColorKey[] = ['yellow', 'blue', 'green', 'pink', 'purple'];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return highlights.filter((h) => {
      if (filterColor !== 'all' && h.colorKey !== filterColor) return false;
      if (q && !h.selectedText.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [highlights, filterColor, query]);

  return (
    <div className="space-y-4">
      {/* Search + Color Filter */}
      <div className="space-y-2.5">
        <div className="relative">
          <Search className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 text-[#8A7F72]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm trong các đoạn đã đánh dấu..."
            className="w-full rounded border border-[#D4CBB8] bg-white py-1.5 pl-8 pr-3 text-xs text-[#1E1B18] placeholder:text-[#9A8F80] focus:border-[#9B1B30] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setFilterColor('all')}
            className={`rounded px-2.5 py-1 text-xs font-medium cursor-pointer ${
              filterColor === 'all'
                ? 'bg-[#9B1B30] text-white'
                : 'bg-[#EFE9DA] text-[#4E463E] hover:bg-[#E5DEC9]'
            }`}
          >
            Tất cả ({highlights.length})
          </button>
          {colorKeys.map((k) => {
            const cfg = palette[k];
            const count = highlights.filter((h) => h.colorKey === k).length;
            const active = filterColor === k;
            return (
              <button
                key={k}
                type="button"
                onClick={() => setFilterColor(k)}
                className={`inline-flex items-center gap-1.5 rounded border px-2 py-1 text-xs font-medium cursor-pointer ${
                  active
                    ? 'border-[#9B1B30] bg-white text-[#1E1B18]'
                    : 'border-[#DED6C6] bg-[#FBF8F1] text-[#574F46] hover:bg-[#EFE9DA]'
                }`}
              >
                <span
                  className="h-2.5 w-2.5 rounded-sm border"
                  style={{ backgroundColor: cfg.bgHex, borderColor: cfg.borderHex }}
                />
                <span className="truncate max-w-[100px]">{cfg.labelVi}</span>
                <span className="font-mono text-[10.5px] tabular-nums text-[#8A7F72]">
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => setShowColorCustomizer((v) => !v)}
            className="inline-flex items-center gap-1 text-[11px] font-medium text-[#665E54] hover:text-[#9B1B30] cursor-pointer"
          >
            <Palette className="h-3 w-3" />
            <span>{showColorCustomizer ? 'Đóng tùy chỉnh màu' : 'Tùy chỉnh bảng màu'}</span>
          </button>
        </div>

        {showColorCustomizer && (
          <div className="rounded border border-[#D4CBB8] bg-[#F4EFE3] p-3 space-y-2">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#574F46]">
              Tùy chỉnh nhãn & sắc độ đánh dấu
            </div>
            {colorKeys.map((k) => {
              const cfg = palette[k];
              return (
                <div key={k} className="flex items-center gap-2">
                  <input
                    type="color"
                    value={cfg.bgHex}
                    onChange={(e) =>
                      onUpdateColorConfig(k, { bgHex: e.target.value })
                    }
                    aria-label={`Chọn màu nền cho ${cfg.labelVi}`}
                    className="h-6 w-7 cursor-pointer rounded border border-[#CFC5B1] bg-white p-0.5"
                  />
                  <input
                    type="text"
                    value={cfg.labelVi}
                    onChange={(e) =>
                      onUpdateColorConfig(k, { labelVi: e.target.value })
                    }
                    className="flex-1 rounded border border-[#D4CBB8] bg-white px-2 py-1 text-xs text-[#1E1B18] focus:border-[#9B1B30] focus:outline-none"
                  />
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Highlights List */}
      {filtered.length === 0 ? (
        <div className="rounded border border-dashed border-[#D4CBB8] bg-[#FBF8F1] p-5 text-center">
          <p className="text-xs font-medium text-[#574F46]">
            {highlights.length === 0
              ? 'Chưa có đoạn văn nào được đánh dấu.'
              : 'Không tìm thấy đoạn đánh dấu phù hợp.'}
          </p>
          <p className="mt-1 text-[11px] text-[#8A7F72]">
            Bôi đen trực tiếp bất kỳ đoạn văn tiếng Việt nào trên trang sách để đánh dấu bằng 5 gam màu học thuật.
          </p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {filtered.map((hl) => {
            const cfg = palette[hl.colorKey];
            const sec = getSectionById(hl.sectionId);
            return (
              <div
                key={hl.id}
                className="rounded border border-[#DED6C6] bg-[#FBF8F1] p-3"
              >
                <div className="flex items-center justify-between gap-2 text-[11px] text-[#665E54]">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span
                      className="h-2.5 w-2.5 rounded-sm border shrink-0"
                      style={{ backgroundColor: cfg.bgHex, borderColor: cfg.borderHex }}
                    />
                    <span className="font-medium text-[#1E1B18] truncate">
                      {cfg.labelVi}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums shrink-0">
                      Trang {hl.pageNumber}
                    </span>
                  </div>
                  <span className="font-mono text-[10.5px] text-[#8A7F72] shrink-0">
                    {new Date(hl.createdAt).toLocaleDateString('vi-VN')}
                  </span>
                </div>

                {sec && (
                  <div className="mt-0.5 text-[11px] text-[#8A7F72] truncate">
                    {sec.titleVi}
                  </div>
                )}

                <blockquote
                  onClick={() => onJumpToHighlight(hl)}
                  style={{ backgroundColor: `${cfg.bgHex}55` }}
                  className="font-editorial-body mt-2 cursor-pointer rounded px-2.5 py-1.5 text-[13px] leading-relaxed text-[#1E1B18] hover:opacity-90"
                >
                  "{hl.selectedText}"
                </blockquote>

                <div className="mt-2.5 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1">
                    {colorKeys.map((ck) => (
                      <button
                        key={ck}
                        type="button"
                        onClick={() => onChangeColor(hl.id, ck)}
                        className={`h-3.5 w-3.5 rounded-sm border cursor-pointer ${
                          hl.colorKey === ck ? 'ring-1 ring-[#9B1B30]' : 'opacity-70 hover:opacity-100'
                        }`}
                        style={{
                          backgroundColor: palette[ck].bgHex,
                          borderColor: palette[ck].borderHex,
                        }}
                        title={`Đổi sang ${palette[ck].labelVi}`}
                        aria-label={`Đổi màu ${palette[ck].labelVi}`}
                      />
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onJumpToHighlight(hl)}
                      className="inline-flex items-center gap-0.5 text-[11px] font-medium text-[#9B1B30] hover:underline cursor-pointer"
                    >
                      <span>Đến trang</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onAttachNote(hl)}
                      className="inline-flex items-center gap-0.5 text-[11px] font-medium text-[#4E463E] hover:text-[#9B1B30] cursor-pointer"
                    >
                      <StickyNote className="h-3 w-3" />
                      <span>Ghi chú</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onAskAi(hl)}
                      className="inline-flex items-center gap-0.5 text-[11px] font-medium text-[#4E463E] hover:text-[#9B1B30] cursor-pointer"
                    >
                      <Sparkles className="h-3 w-3" />
                      <span>AI</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemove(hl.id)}
                      className="text-[#8A7F72] hover:text-[#9B1B30] cursor-pointer"
                      aria-label="Xóa đánh dấu"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
