import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Search, Sparkles } from 'lucide-react';
import { CHAPTER_1_TERMINOLOGY } from '../../data/terminology';
import { CHAPTER_1_SECTIONS, getSectionById } from '../../data/chapter1';
import type { TermEntry } from '../../types/book';

interface TerminologyPanelProps {
  focusedTermId: string | null;
  onJumpToPage: (page: number) => void;
  onAskAiTerm: (term: TermEntry) => void;
}

export const TerminologyPanel: React.FC<TerminologyPanelProps> = ({
  focusedTermId,
  onJumpToPage,
  onAskAiTerm,
}) => {
  const [query, setQuery] = useState('');
  const [sectionFilter, setSectionFilter] = useState<string>('all');
  const [showAllEnDefs, setShowAllEnDefs] = useState(true);
  const cardRefs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    if (focusedTermId && cardRefs.current[focusedTermId]) {
      setQuery('');
      setSectionFilter('all');
      window.setTimeout(() => {
        cardRefs.current[focusedTermId]?.scrollIntoView({
          behavior: 'smooth',
          block: 'center',
        });
      }, 120);
    }
  }, [focusedTermId]);

  const sectionsWithTerms = useMemo(() => {
    const ids = new Set(CHAPTER_1_TERMINOLOGY.map((t) => t.sectionId));
    return CHAPTER_1_SECTIONS.filter((s) => ids.has(s.id));
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CHAPTER_1_TERMINOLOGY.filter((term) => {
      if (sectionFilter !== 'all' && term.sectionId !== sectionFilter) return false;
      if (!q) return true;
      return (
        term.viTerm.toLowerCase().includes(q) ||
        term.enTerm.toLowerCase().includes(q) ||
        term.definitionVi.toLowerCase().includes(q) ||
        term.definitionEn.toLowerCase().includes(q) ||
        term.alternativesVi.some((alt) => alt.toLowerCase().includes(q)) ||
        term.translationDecision.toLowerCase().includes(q)
      );
    });
  }, [query, sectionFilter]);

  return (
    <div className="space-y-4">
      <div className="rounded border border-[#DED6C6] bg-[#F4EFE3] p-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#9B1B30]">
              Cơ sở dữ liệu thuật ngữ Chương 1
            </h3>
            <p className="mt-0.5 text-[11px] text-[#665E54]">
              {CHAPTER_1_TERMINOLOGY.length} thuật ngữ kinh tế học chuẩn hóa song ngữ Anh–Việt.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowAllEnDefs((v) => !v)}
            className={`rounded border px-2 py-1 text-[11px] font-medium cursor-pointer shrink-0 ${
              showAllEnDefs
                ? 'border-[#9B1B30] bg-[#9B1B30]/10 text-[#9B1B30]'
                : 'border-[#D4CBB8] bg-[#FBF8F1] text-[#4E463E]'
            }`}
          >
            {showAllEnDefs ? 'Ẩn định nghĩa EN' : 'Hiện định nghĩa EN'}
          </button>
        </div>
      </div>

      {/* Search + Section Filter */}
      <div className="space-y-2">
        <div className="relative">
          <Search className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 text-[#8A7F72]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tra cứu thuật ngữ Việt / Anh hoặc định nghĩa..."
            className="w-full rounded border border-[#D4CBB8] bg-white py-1.5 pl-8 pr-3 text-xs text-[#1E1B18] placeholder:text-[#9A8F80] focus:border-[#9B1B30] focus:outline-none"
          />
        </div>

        <select
          value={sectionFilter}
          onChange={(e) => setSectionFilter(e.target.value)}
          aria-label="Lọc theo mục"
          className="w-full rounded border border-[#D4CBB8] bg-white px-2.5 py-1.5 text-xs text-[#1E1B18] focus:border-[#9B1B30] focus:outline-none cursor-pointer"
        >
          <option value="all">Tất cả các mục ({CHAPTER_1_TERMINOLOGY.length} thuật ngữ)</option>
          {sectionsWithTerms.map((sec) => (
            <option key={sec.id} value={sec.id}>
              {sec.number} · {sec.titleVi}
            </option>
          ))}
        </select>
      </div>

      {/* Terminology Cards */}
      {filtered.length === 0 ? (
        <div className="rounded border border-dashed border-[#D4CBB8] bg-[#FBF8F1] p-5 text-center">
          <p className="text-xs font-medium text-[#574F46]">
            Không tìm thấy thuật ngữ phù hợp.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((term) => {
            const sec = getSectionById(term.sectionId);
            const isFocused = focusedTermId === term.id;
            return (
              <article
                key={term.id}
                ref={(el) => {
                  cardRefs.current[term.id] = el;
                }}
                className={`rounded border p-3.5 transition-colors ${
                  isFocused
                    ? 'border-[#9B1B30] bg-[#9B1B30]/5'
                    : 'border-[#DED6C6] bg-[#FBF8F1]'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className="font-editorial-display text-lg font-bold leading-snug text-[#1E1B18]">
                      {term.viTerm}
                    </h4>
                    <div className="text-xs font-medium italic text-[#9B1B30]">
                      {term.enTerm}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onJumpToPage(term.firstOccurrenceDigitalPage)}
                    className="inline-flex items-center gap-0.5 rounded border border-[#D4CBB8] bg-white px-2 py-1 text-[11px] font-medium text-[#1E1B18] hover:border-[#9B1B30] hover:text-[#9B1B30] shrink-0 cursor-pointer"
                    title={`Đi tới trang ${term.firstOccurrenceDigitalPage} (nguyên bản tr. ${term.firstOccurrenceOrigPage})`}
                  >
                    <span className="font-mono tabular-nums">
                      Tr. {term.firstOccurrenceDigitalPage}
                    </span>
                    <ArrowUpRight className="h-3 w-3" />
                  </button>
                </div>

                <p className="font-editorial-body mt-2 text-[13.5px] leading-relaxed text-[#1E1B18]">
                  {term.definitionVi}
                </p>

                {showAllEnDefs && (
                  <p className="mt-1.5 border-t border-[#ECE5D5] pt-1.5 font-editorial-body text-xs italic text-[#665E54]">
                    Original: "{term.definitionEn}"
                  </p>
                )}

                <dl className="mt-2.5 space-y-1 border-t border-[#ECE5D5] pt-2 text-[11.5px]">
                  <div className="flex flex-wrap gap-1 text-[#574F46]">
                    <dt className="font-semibold text-[#1E1B18]">Xuất hiện đầu tiên:</dt>
                    <dd>
                      {sec?.titleVi || term.sectionId} ·{' '}
                      <span className="font-mono tabular-nums">
                        Sách gốc tr. {term.firstOccurrenceOrigPage}
                      </span>
                    </dd>
                  </div>
                  {term.alternativesVi.length > 0 && (
                    <div className="flex flex-wrap gap-1 text-[#574F46]">
                      <dt className="font-semibold text-[#1E1B18]">Phương án dịch khác:</dt>
                      <dd>{term.alternativesVi.join(', ')}</dd>
                    </div>
                  )}
                  <div className="text-[#574F46]">
                    <dt className="inline font-semibold text-[#1E1B18]">Quyết định dịch thuật: </dt>
                    <dd className="inline leading-relaxed">{term.translationDecision}</dd>
                  </div>
                </dl>

                <div className="mt-2.5 flex items-center justify-end gap-3 border-t border-[#ECE5D5] pt-2">
                  <button
                    type="button"
                    onClick={() => onAskAiTerm(term)}
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-[#4E463E] hover:text-[#9B1B30] cursor-pointer"
                  >
                    <Sparkles className="h-3 w-3" />
                    <span>Phân tích thuật ngữ với AI</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
