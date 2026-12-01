import React, { useState } from 'react';
import { BookOpen, Languages, MessageSquarePlus, ArrowUpRight } from 'lucide-react';
import type {
  ContentBlock,
  HighlightColorConfig,
  HighlightColorKey,
  StudyNote,
  TextHighlight,
} from '../types/book';

interface BookBlockRendererProps {
  block: ContentBlock;
  pageNumber: number;
  highlights: TextHighlight[];
  notes: StudyNote[];
  palette: Record<HighlightColorKey, HighlightColorConfig>;
  showInlineEnglishOnDefs: boolean;
  flashedBlockId: string | null;
  onHighlightClick: (highlight: TextHighlight, rect: DOMRect) => void;
  onCreateMarginNote: (block: ContentBlock, pageNumber: number, customExcerpt?: string) => void;
  onOpenTerm: (termId: string) => void;
}

/**
 * Splits a block's Vietnamese plain text into segments overlaid with active highlights.
 */
function renderTextWithHighlights(
  text: string,
  blockHighlights: TextHighlight[],
  palette: Record<HighlightColorKey, HighlightColorConfig>,
  onHighlightClick: (highlight: TextHighlight, rect: DOMRect) => void
): React.ReactNode {
  if (!blockHighlights.length) {
    return text;
  }

  const sorted = [...blockHighlights]
    .filter((h) => h.startOffset < h.endOffset && h.startOffset < text.length)
    .sort((a, b) => a.startOffset - b.startOffset);

  if (!sorted.length) {
    return text;
  }

  const parts: React.ReactNode[] = [];
  let cursor = 0;

  for (const hl of sorted) {
    const start = Math.max(cursor, hl.startOffset);
    const end = Math.min(text.length, hl.endOffset);
    if (start >= end) continue;

    if (start > cursor) {
      parts.push(
        <React.Fragment key={`txt-${cursor}`}>
          {text.slice(cursor, start)}
        </React.Fragment>
      );
    }

    const cfg = palette[hl.colorKey];
    parts.push(
      <mark
        key={hl.id}
        data-highlight-id={hl.id}
        onClick={(e) => {
          e.stopPropagation();
          onHighlightClick(hl, e.currentTarget.getBoundingClientRect());
        }}
        style={{
          backgroundColor: cfg ? `${cfg.bgHex}CC` : '#FDE68ACC',
          borderBottom: `2px solid ${cfg ? cfg.borderHex : '#D97706'}`,
        }}
        className="cursor-pointer rounded-[2px] px-0.5 text-[#1E1B18] transition-opacity hover:opacity-90"
        title={`${cfg?.labelVi || 'Đánh dấu'} — Nhấn để chỉnh sửa hoặc ghi chú`}
      >
        {text.slice(start, end)}
      </mark>
    );
    cursor = end;
  }

  if (cursor < text.length) {
    parts.push(
      <React.Fragment key={`txt-end-${cursor}`}>
        {text.slice(cursor)}
      </React.Fragment>
    );
  }

  return parts;
}

export const BookBlockRenderer: React.FC<BookBlockRendererProps> = ({
  block,
  pageNumber,
  highlights,
  notes,
  palette,
  showInlineEnglishOnDefs,
  flashedBlockId,
  onHighlightClick,
  onCreateMarginNote,
  onOpenTerm,
}) => {
  const [revealEn, setRevealEn] = useState(false);
  const [imgError, setImgError] = useState(false);

  const blockHighlights = highlights.filter((h) => h.blockId === block.blockId);
  const blockNotesCount = notes.filter((n) => n.blockId === block.blockId).length;
  const isFlashed = flashedBlockId === block.blockId;
  const showEnglishNow = revealEn || (block.type === 'definition' && showInlineEnglishOnDefs);

  const selectableText = (text: string, className = '') => (
    <span
      data-block-id={block.blockId}
      data-block-text="true"
      className={className}
    >
      {renderTextWithHighlights(text, blockHighlights, palette, onHighlightClick)}
    </span>
  );

  if (block.type === 'chapter_hero') {
    return (
      <div
        id={`block-${block.blockId}`}
        className={`mb-5 ${isFlashed ? 'animate-passage-flash rounded-md' : ''}`}
      >
        <div className="mb-3 overflow-hidden rounded border border-[#DED6C6] bg-[#EFE9DA]">
          {block.imageUrl && !imgError ? (
            <img
              src={block.imageUrl}
              alt={block.imageCaptionVi || block.titleVi || 'Minh họa Chương 1'}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="aspect-[16/10] w-full object-cover"
            />
          ) : (
            <div className="flex aspect-[16/10] w-full flex-col items-center justify-center gap-2 bg-[#EFE9DA] px-6 text-center text-[#665E54]">
              <BookOpen className="h-8 w-8 text-[#9B1B30]" />
              <span className="font-editorial-display text-lg font-semibold text-[#1E1B18]">
                Chương 1 · Mười Nguyên lý Kinh tế học
              </span>
            </div>
          )}
          {block.imageCaptionVi && (
            <p className="border-t border-[#DED6C6] bg-[#F5F0E4] px-3 py-1.5 text-[11px] italic text-[#665E54]">
              {block.imageCaptionVi}
            </p>
          )}
        </div>

        <div className="flex items-baseline justify-between gap-4 border-b border-[#DED6C6] pb-3">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9B1B30]">
              {block.subtitleVi}
            </div>
            <h1 className="font-editorial-display mt-1 text-3xl font-bold leading-[1.12] text-[#1E1B18] sm:text-4xl">
              {selectableText(block.titleVi || block.viText)}
            </h1>
            {block.titleEn && (
              <div className="mt-1 font-editorial-body text-sm italic text-[#665E54]">
                {block.titleEn}
              </div>
            )}
          </div>
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded border border-[#9B1B30]/30 bg-[#9B1B30] font-editorial-display text-2xl font-bold text-[#FBF8F1]">
            1
          </div>
        </div>
      </div>
    );
  }

  if (block.type === 'section_header') {
    return (
      <div
        id={`block-${block.blockId}`}
        className={`mt-4 mb-3 border-y border-[#D8CEBA] bg-[#EFE9DA]/80 px-3.5 py-2 ${
          isFlashed ? 'animate-passage-flash' : ''
        }`}
      >
        <h2 className="font-editorial-display text-xl font-bold leading-snug text-[#9B1B30]">
          {selectableText(block.titleVi || block.viText)}
        </h2>
        {showEnglishNow && block.titleEn && (
          <p className="mt-0.5 text-xs italic text-[#665E54]">{block.titleEn}</p>
        )}
      </div>
    );
  }

  if (block.type === 'subsection_header') {
    return (
      <div
        id={`block-${block.blockId}`}
        className={`mt-4 mb-2 ${isFlashed ? 'animate-passage-flash rounded' : ''}`}
      >
        <h3 className="font-editorial-display text-[19px] font-bold leading-snug text-[#1E1B18]">
          <span className="text-[#9B1B30]">{selectableText(block.titleVi || block.viText)}</span>
        </h3>
        {block.titleEn && (
          <p className="mt-0.5 text-[11.5px] italic text-[#665E54]">{block.titleEn}</p>
        )}
      </div>
    );
  }

  if (block.type === 'definition') {
    return (
      <aside
        id={`block-${block.blockId}`}
        className={`my-3 rounded border border-[#D8CEBA] bg-[#F4EFE3]/90 px-3.5 py-2.5 ${
          isFlashed ? 'animate-passage-flash' : ''
        }`}
      >
        <div className="flex items-start justify-between gap-2">
          <div>
            <span className="text-xs font-bold tracking-wide text-[#9B1B30]">
              {block.titleVi}
            </span>
            <p className="font-editorial-body mt-1 text-[13.5px] leading-relaxed text-[#1E1B18]">
              {selectableText(block.viText)}
            </p>
          </div>
          <div className="flex items-center gap-1 shrink-0">
            {block.enText && (
              <button
                type="button"
                onClick={() => setRevealEn((v) => !v)}
                className="rounded px-1.5 py-0.5 text-[11px] font-medium text-[#665E54] hover:bg-[#E7E0CE] hover:text-[#1E1B18] cursor-pointer"
                title="Hiện/ẩn định nghĩa tiếng Anh gốc"
              >
                EN
              </button>
            )}
            {block.termId && (
              <button
                type="button"
                onClick={() => onOpenTerm(block.termId!)}
                className="rounded px-1.5 py-0.5 text-[11px] font-medium text-[#9B1B30] hover:bg-[#9B1B30]/10 cursor-pointer"
                title="Xem trong Từ điển thuật ngữ"
              >
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
        {showEnglishNow && block.enText && (
          <p className="mt-1.5 border-t border-[#DED6C6] pt-1.5 font-editorial-body text-xs italic text-[#574F46]">
            {block.titleEn}: {block.enText}
          </p>
        )}
      </aside>
    );
  }

  if (block.type === 'case_study' || block.type === 'in_the_news' || block.type === 'fyi') {
    const surfaceClasses =
      block.type === 'in_the_news'
        ? 'border-[#C8D0B8] bg-[#EFF2E6]/90'
        : block.type === 'fyi'
        ? 'border-[#C8CFD9] bg-[#ECEFF4]/90'
        : 'border-[#D5CCBA] bg-[#F4EFE4]';

    const kickerLabel =
      block.type === 'in_the_news'
        ? 'Trong tin tức · In The News'
        : block.type === 'fyi'
        ? 'Thông tin thêm · FYI'
        : 'Nghiên cứu tình huống · Case Study';

    return (
      <section
        id={`block-${block.blockId}`}
        className={`my-3 rounded border px-4 py-3 ${surfaceClasses} ${
          isFlashed ? 'animate-passage-flash' : ''
        }`}
      >
        <div className="flex items-start justify-between gap-2 border-b border-black/10 pb-2">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9B1B30]">
              {kickerLabel}
            </div>
            <h4 className="font-editorial-display mt-0.5 text-lg font-bold text-[#1E1B18]">
              {block.titleVi}
            </h4>
            {block.subtitleVi && (
              <div className="mt-0.5 font-editorial-body text-[13.5px] font-semibold text-[#2E2924]">
                {block.subtitleVi}
              </div>
            )}
            {block.authorLine && (
              <div className="mt-0.5 text-[11.5px] text-[#574F46]">{block.authorLine}</div>
            )}
          </div>
          <div className="flex items-center gap-1 shrink-0">
            {block.enText && (
              <button
                type="button"
                onClick={() => setRevealEn((v) => !v)}
                className="rounded px-1.5 py-0.5 text-[11px] font-medium text-[#574F46] hover:bg-black/5 cursor-pointer"
                title="Xem trích dẫn tiếng Anh gốc"
              >
                EN
              </button>
            )}
            <button
              type="button"
              onClick={() => onCreateMarginNote(block, pageNumber)}
              className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[11px] font-medium text-[#574F46] hover:bg-black/5 hover:text-[#9B1B30] cursor-pointer"
              title="Ghi chú cho mục này"
            >
              <MessageSquarePlus className="h-3.5 w-3.5" />
              {blockNotesCount > 0 && <span className="font-mono">{blockNotesCount}</span>}
            </button>
          </div>
        </div>

        {block.imageUrl && !imgError && (
          <figure className="float-right ml-3.5 mb-2 mt-2.5 w-28 overflow-hidden rounded border border-black/15 bg-white">
            <img
              src={block.imageUrl}
              alt={block.imageCaptionVi || block.titleVi || ''}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="aspect-[3/4] w-full object-cover"
            />
            {block.imageCaptionVi && (
              <figcaption className="px-1.5 py-1 text-[10px] leading-tight text-[#574F46]">
                {block.imageCaptionVi}
              </figcaption>
            )}
          </figure>
        )}

        <div className="font-editorial-body mt-2.5 space-y-2 text-[14px] leading-[1.68] text-[#1E1B18] whitespace-pre-line">
          {selectableText(block.viText)}
        </div>

        {block.itemsVi && block.itemsVi.length > 0 && (
          <ul className="font-editorial-body mt-2.5 space-y-1.5 pl-4 text-[13.5px] leading-[1.62] text-[#1E1B18] list-disc">
            {block.itemsVi.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        )}

        {block.sourceLine && (
          <div className="mt-2.5 border-t border-black/10 pt-1.5 text-[11px] italic text-[#574F46]">
            {block.sourceLine}
          </div>
        )}

        {showEnglishNow && block.enText && (
          <div className="mt-2.5 rounded border border-black/10 bg-white/60 p-2.5 font-editorial-body text-xs italic leading-relaxed text-[#4E463E]">
            {block.enText}
          </div>
        )}
      </section>
    );
  }

  if (block.type === 'quick_quiz') {
    return (
      <div
        id={`block-${block.blockId}`}
        className={`my-3 rounded border border-[#D8CEBA] bg-[#FBF8F1] px-3.5 py-2.5 ${
          isFlashed ? 'animate-passage-flash' : ''
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#9B1B30]">
            {block.titleVi}
          </span>
          <div className="flex items-center gap-1.5">
            {block.enText && (
              <button
                type="button"
                onClick={() => setRevealEn((v) => !v)}
                className="text-[11px] font-medium text-[#665E54] hover:text-[#1E1B18] cursor-pointer"
              >
                {revealEn ? 'Ẩn EN' : 'Xem EN'}
              </button>
            )}
            <button
              type="button"
              onClick={() => onCreateMarginNote(block, pageNumber)}
              className="inline-flex items-center gap-1 text-[11px] font-medium text-[#9B1B30] hover:underline cursor-pointer"
            >
              <MessageSquarePlus className="h-3 w-3" />
              <span>Trả lời</span>
            </button>
          </div>
        </div>
        <p className="font-editorial-body mt-1 text-[13.5px] italic leading-relaxed text-[#2C2723]">
          {selectableText(block.viText)}
        </p>
        {showEnglishNow && block.enText && (
          <p className="mt-1.5 border-t border-[#DED6C6] pt-1 text-xs italic text-[#665E54]">
            {block.enText}
          </p>
        )}
      </div>
    );
  }

  if (block.type === 'cartoon_note') {
    return (
      <div
        id={`block-${block.blockId}`}
        className="my-2.5 rounded border border-dashed border-[#C9BFA9] bg-[#F6F2E8] px-3.5 py-2"
      >
        <div className="text-[11px] font-medium text-[#665E54]">{block.titleVi}</div>
        <p className="font-editorial-body mt-0.5 text-[13.5px] italic text-[#1E1B18]">
          {selectableText(block.viText)}
        </p>
      </div>
    );
  }

  if (block.type === 'bullet_list' && block.itemsVi) {
    return (
      <div id={`block-${block.blockId}`} className="my-2.5">
        <ul className="font-editorial-body space-y-1.5 pl-5 text-[14.5px] leading-[1.68] text-[#1E1B18] list-disc">
          {block.itemsVi.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      </div>
    );
  }

  if (block.type === 'table_principles' && block.tableGroups) {
    return (
      <div
        id={`block-${block.blockId}`}
        className={`my-3 rounded border border-[#C8D0DC] bg-[#EDF1F6]/85 p-3.5 ${
          isFlashed ? 'animate-passage-flash' : ''
        }`}
      >
        <div className="flex items-center justify-between border-b border-[#C8D0DC] pb-2">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#1E3A5F]">
              Bảng 1 · Table 1
            </div>
            <h4 className="font-editorial-display text-lg font-bold text-[#1E1B18]">
              Mười Nguyên lý Kinh tế học
            </h4>
          </div>
          <button
            type="button"
            onClick={() => setRevealEn((v) => !v)}
            className="rounded px-2 py-0.5 text-[11px] font-medium text-[#475569] hover:bg-black/5 cursor-pointer"
          >
            {revealEn ? 'Ẩn tiếng Anh' : 'Đối chiếu EN'}
          </button>
        </div>

        <div className="mt-2.5 space-y-3">
          {block.tableGroups.map((grp, gi) => (
            <div key={gi}>
              <div className="text-xs font-bold text-[#1E3A5F]">
                {grp.groupTitleVi}
                {revealEn && (
                  <span className="ml-1.5 font-normal italic text-[#64748B]">
                    ({grp.groupTitleEn})
                  </span>
                )}
              </div>
              <ol className="mt-1 space-y-1">
                {grp.rows.map((r) => (
                  <li
                    key={r.num}
                    className="flex items-baseline gap-2 text-[13px] leading-snug text-[#1E1B18]"
                  >
                    <span className="font-mono text-xs font-semibold tabular-nums text-[#9B1B30] w-5 shrink-0">
                      {r.num}.
                    </span>
                    <div>
                      <span className="font-editorial-body">{r.vi}</span>
                      {revealEn && (
                        <span className="ml-1.5 text-[11.5px] italic text-[#574F46]">
                          — {r.en}
                        </span>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (block.type === 'summary' && block.itemsVi) {
    return (
      <section
        id={`block-${block.blockId}`}
        className={`my-3 rounded border border-[#D8CEBA] bg-[#F2ECE0] p-3.5 ${
          isFlashed ? 'animate-passage-flash' : ''
        }`}
      >
        <div className="flex items-center justify-between border-b border-[#D8CEBA] pb-1.5">
          <h4 className="text-xs font-bold uppercase tracking-[0.14em] text-[#9B1B30]">
            {block.titleVi}
          </h4>
          {block.itemsEn && (
            <button
              type="button"
              onClick={() => setRevealEn((v) => !v)}
              className="text-[11px] font-medium text-[#665E54] hover:text-[#1E1B18] cursor-pointer"
            >
              {revealEn ? 'Ẩn EN' : 'Xem EN'}
            </button>
          )}
        </div>
        <ul className="font-editorial-body mt-2.5 space-y-2 pl-4 text-[13.5px] leading-[1.64] text-[#1E1B18] list-disc">
          {block.itemsVi.map((item, idx) => (
            <li key={idx}>
              <p>{item}</p>
              {revealEn && block.itemsEn?.[idx] && (
                <p className="mt-1 text-xs italic text-[#574F46]">{block.itemsEn[idx]}</p>
              )}
            </li>
          ))}
        </ul>
      </section>
    );
  }

  if (block.type === 'key_concepts' && block.conceptsList) {
    return (
      <section
        id={`block-${block.blockId}`}
        className={`my-3 rounded border border-[#D8CEBA] bg-[#F4EFE3] p-3.5 ${
          isFlashed ? 'animate-passage-flash' : ''
        }`}
      >
        <h4 className="border-b border-[#D8CEBA] pb-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#9B1B30]">
          {block.titleVi}
        </h4>
        <div className="mt-2.5 grid grid-cols-1 gap-x-4 gap-y-1.5 sm:grid-cols-2">
          {block.conceptsList.map((c) => (
            <button
              key={c.termId}
              type="button"
              onClick={() => onOpenTerm(c.termId)}
              className="flex items-baseline justify-between gap-2 border-b border-[#E7E0CE] pb-1 text-left text-[13px] hover:text-[#9B1B30] transition-colors cursor-pointer"
            >
              <span>
                <span className="font-medium text-[#1E1B18]">{c.viTerm}</span>{' '}
                <span className="italic text-[#665E54]">({c.enTerm})</span>
              </span>
              <span className="font-mono text-[11px] tabular-nums text-[#8A7F72] shrink-0">
                tr. {c.origPage}
              </span>
            </button>
          ))}
        </div>
      </section>
    );
  }

  if ((block.type === 'review_questions' || block.type === 'problems') && block.exercises) {
    return (
      <section
        id={`block-${block.blockId}`}
        className={`my-3 rounded border border-[#D8CEBA] bg-[#FBF8F1] p-3.5 ${
          isFlashed ? 'animate-passage-flash' : ''
        }`}
      >
        <div className="flex items-center justify-between border-b border-[#D8CEBA] pb-1.5">
          <h4 className="text-xs font-bold uppercase tracking-[0.14em] text-[#9B1B30]">
            {block.titleVi}
          </h4>
          <button
            type="button"
            onClick={() => setRevealEn((v) => !v)}
            className="text-[11px] font-medium text-[#665E54] hover:text-[#1E1B18] cursor-pointer"
          >
            {revealEn ? 'Ẩn EN' : 'Đối chiếu EN'}
          </button>
        </div>
        <ol className="mt-2.5 space-y-2.5">
          {block.exercises.map((ex) => (
            <li key={ex.number} className="text-[13.5px] leading-[1.6] text-[#1E1B18]">
              <div className="flex items-start justify-between gap-2">
                <div className="font-editorial-body flex gap-2">
                  <span className="font-mono text-xs font-bold tabular-nums text-[#9B1B30] mt-0.5 shrink-0">
                    {ex.number}.
                  </span>
                  <div>
                    <span>{ex.promptVi}</span>
                    {revealEn && (
                      <p className="mt-0.5 text-xs italic text-[#574F46]">{ex.promptEn}</p>
                    )}
                    {ex.subParts && (
                      <ol className="mt-1 space-y-1 pl-3">
                        {ex.subParts.map((sp) => (
                          <li key={sp.label} className="flex gap-1.5 text-[13px]">
                            <span className="font-mono font-semibold text-[#665E54]">
                              {sp.label}.
                            </span>
                            <div>
                              <span>{sp.vi}</span>
                              {revealEn && (
                                <span className="ml-1.5 text-xs italic text-[#665E54]">
                                  ({sp.en})
                                </span>
                              )}
                            </div>
                          </li>
                        ))}
                      </ol>
                    )}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onCreateMarginNote(
                      block,
                      pageNumber,
                      `${block.titleVi} — Câu ${ex.number}: ${ex.promptVi}`
                    )
                  }
                  className="shrink-0 rounded p-1 text-[#8A7F72] hover:bg-[#EFE9DA] hover:text-[#9B1B30] cursor-pointer"
                  title={`Ghi lời giải / ghi chú cho câu ${ex.number}`}
                >
                  <MessageSquarePlus className="h-3.5 w-3.5" />
                </button>
              </div>
            </li>
          ))}
        </ol>
      </section>
    );
  }

  // Default: academic paragraph with optional dropCap, English toggle, and margin note affordance
  return (
    <div
      id={`block-${block.blockId}`}
      className={`group relative my-2.5 rounded px-1 -mx-1 transition-colors ${
        isFlashed ? 'animate-passage-flash' : ''
      }`}
    >
      <p
        className={`font-editorial-body text-[15px] leading-[1.76] text-[#1E1B18] ${
          block.dropCap ? 'chapter-dropcap' : ''
        }`}
      >
        {selectableText(block.viText)}
      </p>

      {/* Subtle margin action strip revealed on hover or when notes/EN toggle exist */}
      <div className="mt-1 flex items-center justify-end gap-2 opacity-0 transition-opacity group-hover:opacity-100 focus-within:opacity-100">
        {block.enText && (
          <button
            type="button"
            onClick={() => setRevealEn((v) => !v)}
            className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[11px] font-medium text-[#665E54] hover:bg-[#EFE9DA] hover:text-[#1E1B18] cursor-pointer"
            title="Xem câu gốc tiếng Anh"
          >
            <Languages className="h-3 w-3" />
            <span>{revealEn ? 'Ẩn tiếng Anh' : 'Xem tiếng Anh'}</span>
          </button>
        )}
        <button
          type="button"
          onClick={() => onCreateMarginNote(block, pageNumber)}
          className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[11px] font-medium text-[#665E54] hover:bg-[#EFE9DA] hover:text-[#9B1B30] cursor-pointer"
          title="Tạo ghi chú lề cho đoạn này"
        >
          <MessageSquarePlus className="h-3 w-3" />
          <span>
            Ghi chú lề{blockNotesCount > 0 ? ` (${blockNotesCount})` : ''}
          </span>
        </button>
      </div>

      {showEnglishNow && block.enText && (
        <p className="mt-1 mb-2 rounded border border-[#DFD8C8] bg-[#F4EFE3]/70 px-3 py-2 font-editorial-body text-[12.5px] italic leading-relaxed text-[#574F46]">
          {block.enText}
        </p>
      )}
    </div>
  );
};
