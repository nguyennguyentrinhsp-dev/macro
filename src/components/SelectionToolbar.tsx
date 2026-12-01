import React from 'react';
import { StickyNote, Sparkles } from 'lucide-react';
import type { HighlightColorConfig, HighlightColorKey } from '../types/book';

export interface PendingSelection {
  blockId: string;
  sectionId: string;
  pageNumber: number;
  startOffset: number;
  endOffset: number;
  selectedText: string;
  rect: { x: number; y: number };
}

interface SelectionToolbarProps {
  selection: PendingSelection;
  palette: Record<HighlightColorKey, HighlightColorConfig>;
  onHighlight: (color: HighlightColorKey) => void;
  onHighlightAndNote: (color: HighlightColorKey) => void;
  onAskAi: () => void;
}

export const SelectionToolbar: React.FC<SelectionToolbarProps> = ({
  selection,
  palette,
  onHighlight,
  onHighlightAndNote,
  onAskAi,
}) => {
  const colorKeys: HighlightColorKey[] = ['yellow', 'blue', 'green', 'pink', 'purple'];

  return (
    <div
      data-floating-toolbar="true"
      style={{
        left: `${Math.min(Math.max(selection.rect.x, 165), window.innerWidth - 165)}px`,
        top: `${Math.max(selection.rect.y - 12, 68)}px`,
        transform: 'translate(-50%, -100%)',
      }}
      className="fixed z-50 flex items-center gap-1.5 rounded-lg border border-[#CFC5B1] bg-[#FBF8F1] px-2.5 py-1.5 shadow-xl"
    >
      <div className="flex items-center gap-1.5 pr-2 border-r border-[#DED6C6]">
        {colorKeys.map((key) => {
          const cfg = palette[key];
          return (
            <button
              key={key}
              type="button"
              onClick={() => onHighlight(key)}
              title={`Đánh dấu: ${cfg.labelVi}`}
              aria-label={`Đánh dấu màu ${cfg.labelVi}`}
              className="h-5 w-5 rounded-sm border transition-transform hover:scale-110 cursor-pointer"
              style={{ backgroundColor: cfg.bgHex, borderColor: cfg.borderHex }}
            />
          );
        })}
      </div>

      <button
        type="button"
        onClick={() => onHighlightAndNote('yellow')}
        className="inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-medium text-[#1E1B18] hover:bg-[#EFE9DA] whitespace-nowrap cursor-pointer"
      >
        <StickyNote className="h-3.5 w-3.5 text-[#9B1B30]" />
        <span>Ghi chú</span>
      </button>

      <button
        type="button"
        onClick={onAskAi}
        className="inline-flex items-center gap-1 rounded bg-[#9B1B30] px-2.5 py-1 text-xs font-medium text-white hover:bg-[#7A1425] whitespace-nowrap cursor-pointer"
      >
        <Sparkles className="h-3.5 w-3.5" />
        <span>Hỏi AI</span>
      </button>
    </div>
  );
};
