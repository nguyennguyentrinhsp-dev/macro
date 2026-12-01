import React from 'react';
import { StickyNote, Sparkles, Trash2 } from 'lucide-react';
import type { HighlightColorConfig, HighlightColorKey, TextHighlight } from '../types/book';

interface HighlightPopoverProps {
  highlight: TextHighlight;
  position: { x: number; y: number };
  palette: Record<HighlightColorKey, HighlightColorConfig>;
  onChangeColor: (highlightId: string, color: HighlightColorKey) => void;
  onAttachNote: (highlight: TextHighlight) => void;
  onAskAi: (highlight: TextHighlight) => void;
  onRemove: (highlightId: string) => void;
  onClose: () => void;
}

export const HighlightPopover: React.FC<HighlightPopoverProps> = ({
  highlight,
  position,
  palette,
  onChangeColor,
  onAttachNote,
  onAskAi,
  onRemove,
  onClose,
}) => {
  const colorKeys: HighlightColorKey[] = ['yellow', 'blue', 'green', 'pink', 'purple'];

  return (
    <div
      data-floating-toolbar="true"
      style={{
        left: `${Math.min(Math.max(position.x, 140), window.innerWidth - 160)}px`,
        top: `${Math.max(position.y - 10, 64)}px`,
        transform: 'translate(-50%, -100%)',
      }}
      className="fixed z-50 flex items-center gap-1.5 rounded-lg border border-[#D4CBB8] bg-[#FBF8F1] px-2.5 py-1.5 shadow-lg"
    >
      <div className="flex items-center gap-1 pr-1.5 border-r border-[#DED6C6]">
        {colorKeys.map((key) => {
          const cfg = palette[key];
          const isCurrent = highlight.colorKey === key;
          return (
            <button
              key={key}
              type="button"
              title={cfg.labelVi}
              onClick={() => {
                onChangeColor(highlight.id, key);
                onClose();
              }}
              className={`h-5 w-5 rounded-sm border transition-transform cursor-pointer ${
                isCurrent ? 'scale-110 ring-2 ring-[#9B1B30]/60' : 'hover:scale-105'
              }`}
              style={{ backgroundColor: cfg.bgHex, borderColor: cfg.borderHex }}
              aria-label={`Đổi sang màu ${cfg.labelVi}`}
            />
          );
        })}
      </div>

      <button
        type="button"
        onClick={() => {
          onAttachNote(highlight);
          onClose();
        }}
        className="inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-medium text-[#1E1B18] hover:bg-[#EFE9DA] whitespace-nowrap cursor-pointer"
      >
        <StickyNote className="h-3.5 w-3.5 text-[#9B1B30]" />
        <span>Ghi chú</span>
      </button>

      <button
        type="button"
        onClick={() => {
          onAskAi(highlight);
          onClose();
        }}
        className="inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-medium text-[#1E1B18] hover:bg-[#EFE9DA] whitespace-nowrap cursor-pointer"
      >
        <Sparkles className="h-3.5 w-3.5 text-[#9B1B30]" />
        <span>Hỏi AI</span>
      </button>

      <button
        type="button"
        onClick={() => {
          onRemove(highlight.id);
          onClose();
        }}
        className="inline-flex items-center gap-1 rounded px-1.5 py-1 text-xs font-medium text-[#9B1B30] hover:bg-[#9B1B30]/10 cursor-pointer"
        title="Xóa đánh dấu"
        aria-label="Xóa đánh dấu"
      >
        <Trash2 className="h-3.5 w-3.5" />
      </button>
    </div>
  );
};
