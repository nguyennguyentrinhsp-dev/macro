import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, BookOpen, GraduationCap, Highlighter, Search, StickyNote, X } from 'lucide-react';
import { CHAPTER_1_PAGES, CHAPTER_1_SECTIONS, getSectionById } from '../data/chapter1';
import { CHAPTER_1_TERMINOLOGY } from '../data/terminology';
import type { StudyNote, TextHighlight } from '../types/book';

type SearchScope = 'all' | 'text' | 'terms' | 'annotations';

interface SearchResultItem {
  id: string;
  kind: 'section' | 'passage' | 'term' | 'highlight' | 'note';
  title: string;
  snippet: string;
  pageNumber?: number;
  originalPageRef?: string;
  blockId?: string;
  termId?: string;
  noteId?: string;
  sectionLabel: string;
}

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  highlights: TextHighlight[];
  notes: StudyNote[];
  onJumpToPage: (page: number, blockId?: string) => void;
  onOpenTerm: (termId: string) => void;
  onOpenNote: (noteId: string) => void;
}

function buildSnippet(text: string, query: string): string {
  const lower = text.toLowerCase();
  const idx = lower.indexOf(query.toLowerCase());
  if (idx === -1) return text.slice(0, 150) + (text.length > 150 ? '...' : '');
  const start = Math.max(0, idx - 48);
  const end = Math.min(text.length, idx + query.length + 88);
  return `${start > 0 ? '...' : ''}${text.slice(start, end)}${end < text.length ? '...' : ''}`;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  isOpen,
  onClose,
  highlights,
  notes,
  onJumpToPage,
  onOpenTerm,
  onOpenNote,
}) => {
  const [query, setQuery] = useState('');
  const [scope, setScope] = useState<SearchScope>('all');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const results = useMemo<SearchResultItem[]>(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];

    const items: SearchResultItem[] = [];

    // 1. Sections & Headings
    if (scope === 'all' || scope === 'text') {
      for (const sec of CHAPTER_1_SECTIONS) {
        if (
          sec.titleVi.toLowerCase().includes(q) ||
          sec.titleEn.toLowerCase().includes(q) ||
          sec.number.toLowerCase().includes(q)
        ) {
          items.push({
            id: `sec-${sec.id}`,
            kind: 'section',
            title: `${sec.number}: ${sec.titleVi}`,
            snippet: sec.titleEn,
            pageNumber: sec.startDigitalPage,
            originalPageRef: sec.originalPageRange,
            sectionLabel: 'Đề mục chương',
          });
        }
      }

      // 2. Textbook Passages, Boxes, Tables, Exercises (VI + EN)
      for (const page of CHAPTER_1_PAGES) {
        const sec = getSectionById(page.sectionId);
        for (const block of page.blocks) {
          const combinedChunks = [
            block.titleVi || '',
            block.titleEn || '',
            block.viText || '',
            block.enText || '',
            ...(block.itemsVi || []),
            ...(block.itemsEn || []),
            ...(block.exercises?.map(
              (ex) =>
                `${ex.promptVi} ${ex.promptEn} ${ex.subParts?.map((s) => `${s.vi} ${s.en}`).join(' ') || ''}`
            ) || []),
            ...(block.tableGroups?.map(
              (g) =>
                `${g.groupTitleVi} ${g.rows.map((r) => `${r.vi} ${r.en}`).join(' ')}`
            ) || []),
          ];

          const fullStr = combinedChunks.filter(Boolean).join(' · ');
          if (fullStr.toLowerCase().includes(q)) {
            const preferredDisplay =
              block.viText && block.viText.toLowerCase().includes(q)
                ? block.viText
                : fullStr;
            items.push({
              id: `blk-${block.blockId}`,
              kind: 'passage',
              title: block.titleVi || sec?.titleVi || `Trang ${page.digitalPage}`,
              snippet: buildSnippet(preferredDisplay, query.trim()),
              pageNumber: page.digitalPage,
              originalPageRef: block.originalPageRef,
              blockId: block.blockId,
              sectionLabel: sec?.titleVi || 'Nội dung sách',
            });
          }
        }
      }
    }

    // 3. Terminology Database
    if (scope === 'all' || scope === 'terms') {
      for (const term of CHAPTER_1_TERMINOLOGY) {
        const haystack = `${term.viTerm} ${term.enTerm} ${term.definitionVi} ${term.definitionEn} ${term.alternativesVi.join(' ')}`.toLowerCase();
        if (haystack.includes(q)) {
          items.push({
            id: `term-${term.id}`,
            kind: 'term',
            title: `${term.viTerm} (${term.enTerm})`,
            snippet: term.definitionVi,
            pageNumber: term.firstOccurrenceDigitalPage,
            originalPageRef: `tr. ${term.firstOccurrenceOrigPage}`,
            termId: term.id,
            sectionLabel: 'Thuật ngữ học thuật',
          });
        }
      }
    }

    // 4. Highlights & Notes
    if (scope === 'all' || scope === 'annotations') {
      for (const hl of highlights) {
        if (hl.selectedText.toLowerCase().includes(q)) {
          items.push({
            id: `hl-${hl.id}`,
            kind: 'highlight',
            title: 'Đoạn văn đã đánh dấu',
            snippet: buildSnippet(hl.selectedText, query.trim()),
            pageNumber: hl.pageNumber,
            blockId: hl.blockId,
            sectionLabel: getSectionById(hl.sectionId)?.titleVi || 'Đánh dấu',
          });
        }
      }

      for (const note of notes) {
        const hay = `${note.title} ${note.content} ${note.passageExcerpt || ''}`.toLowerCase();
        if (hay.includes(q)) {
          items.push({
            id: `note-${note.id}`,
            kind: 'note',
            title: note.title || 'Ghi chú cá nhân',
            snippet: buildSnippet(note.content || note.passageExcerpt || '', query.trim()),
            pageNumber: note.pageNumber,
            blockId: note.blockId,
            noteId: note.id,
            sectionLabel: 'Sổ tay ghi chú',
          });
        }
      }
    }

    return items.slice(0, 45);
  }, [query, scope, highlights, notes]);

  if (!isOpen) return null;

  const handleSelectResult = (item: SearchResultItem) => {
    if (item.kind === 'term' && item.termId) {
      onOpenTerm(item.termId);
      onClose();
      return;
    }
    if (item.kind === 'note' && item.noteId) {
      onOpenNote(item.noteId);
      onClose();
      return;
    }
    if (item.pageNumber) {
      onJumpToPage(item.pageNumber, item.blockId);
      onClose();
    }
  };

  const renderKindIcon = (kind: SearchResultItem['kind']) => {
    switch (kind) {
      case 'term':
        return <GraduationCap className="h-3.5 w-3.5 text-[#9B1B30]" />;
      case 'highlight':
        return <Highlighter className="h-3.5 w-3.5 text-[#9B1B30]" />;
      case 'note':
        return <StickyNote className="h-3.5 w-3.5 text-[#9B1B30]" />;
      default:
        return <BookOpen className="h-3.5 w-3.5 text-[#9B1B30]" />;
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#1E1B18]/45 px-4 pt-14 pb-8 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Tìm kiếm toàn bộ Chương 1"
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[80vh] w-full max-w-2xl flex-col overflow-hidden rounded-lg border border-[#D4CBB8] bg-[#FBF8F1] shadow-2xl"
      >
        {/* Search Input Header */}
        <div className="flex items-center gap-2.5 border-b border-[#DED6C6] bg-white px-4 py-3">
          <Search className="h-4 w-4 text-[#9B1B30] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm khái niệm tiếng Việt, thuật ngữ tiếng Anh (vd: scarcity, lạm phát, Adam Smith)..."
            className="flex-1 text-sm text-[#1E1B18] placeholder:text-[#9A8F80] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded p-1 text-[#665E54] hover:bg-[#EFE9DA] hover:text-[#1E1B18] cursor-pointer"
            aria-label="Đóng tìm kiếm"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scope Filters */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DED6C6] bg-[#F4EFE3] px-4 py-2">
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'all', label: 'Tất cả' },
                { id: 'text', label: 'Nội dung sách' },
                { id: 'terms', label: 'Thuật ngữ' },
                { id: 'annotations', label: 'Đánh dấu & Ghi chú' },
              ] as { id: SearchScope; label: string }[]
            ).map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setScope(s.id)}
                className={`rounded px-2.5 py-1 text-xs font-medium cursor-pointer ${
                  scope === s.id
                    ? 'bg-[#9B1B30] text-white'
                    : 'bg-[#FBF8F1] text-[#4E463E] hover:bg-[#E5DEC9]'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>

          {query.trim().length >= 2 && (
            <span className="font-mono text-[11px] tabular-nums text-[#665E54]">
              {results.length} kết quả
            </span>
          )}
        </div>

        {/* Search Results */}
        <div className="flex-1 overflow-y-auto p-3 editorial-scroll">
          {query.trim().length < 2 ? (
            <div className="p-6 text-center text-xs text-[#665E54]">
              Nhập ít nhất 2 ký tự để tìm kiếm xuyên suốt nội dung Chương 1, thuật ngữ Anh–Việt, đánh dấu và ghi chú cá nhân.
            </div>
          ) : results.length === 0 ? (
            <div className="p-6 text-center text-xs text-[#665E54]">
              Không tìm thấy kết quả nào khớp với "<strong className="text-[#1E1B18]">{query}</strong>".
            </div>
          ) : (
            <div className="space-y-2">
              {results.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectResult(item)}
                  className="w-full rounded border border-[#DED6C6] bg-white p-3 text-left transition-colors hover:border-[#9B1B30] hover:bg-[#FBF8F1] cursor-pointer group"
                >
                  <div className="flex items-center justify-between gap-2 text-[11px] text-[#665E54]">
                    <div className="flex items-center gap-1.5 min-w-0">
                      {renderKindIcon(item.kind)}
                      <span className="font-semibold text-[#9B1B30] shrink-0">
                        {item.sectionLabel}
                      </span>
                      {item.originalPageRef && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono text-[#7A7064]">
                            {item.originalPageRef}
                          </span>
                        </>
                      )}
                    </div>
                    {item.pageNumber && (
                      <span className="inline-flex items-center gap-0.5 font-mono text-[11px] font-medium text-[#9B1B30] shrink-0">
                        <span>Trang {item.pageNumber}</span>
                        <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    )}
                  </div>
                  <div className="mt-1 text-sm font-semibold text-[#1E1B18] group-hover:text-[#9B1B30]">
                    {item.title}
                  </div>
                  <p className="font-editorial-body mt-1 text-xs leading-relaxed text-[#4E463E]">
                    {item.snippet}
                  </p>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
