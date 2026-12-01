import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Download, BookOpen, HelpCircle, Highlighter, StickyNote } from 'lucide-react';
import { CHAPTER_1_META, CHAPTER_1_SECTIONS, getSectionById } from '../../data/chapter1';
import { CHAPTER_1_TERMINOLOGY } from '../../data/terminology';
import { NOTE_CATEGORY_META } from '../../hooks/useStudyStore';
import type {
  HighlightColorConfig,
  HighlightColorKey,
  ReadingProgress,
  StudyNote,
  TextHighlight,
} from '../../types/book';

interface ReviewPanelProps {
  highlights: TextHighlight[];
  notes: StudyNote[];
  progress: ReadingProgress;
  palette: Record<HighlightColorKey, HighlightColorConfig>;
  onJumpToPage: (page: number, blockId?: string) => void;
  onEditNote: (noteId: string) => void;
  onOpenTerm: (termId: string) => void;
}

type ReviewGroupFilter = 'all' | 'key_args' | 'definitions' | 'questions' | 'notes';

export const ReviewPanel: React.FC<ReviewPanelProps> = ({
  highlights,
  notes,
  progress,
  palette,
  onJumpToPage,
  onEditNote,
  onOpenTerm,
}) => {
  const [groupFilter, setGroupFilter] = useState<ReviewGroupFilter>('all');

  const keyHighlights = useMemo(
    () => highlights.filter((h) => h.colorKey === 'yellow' || h.colorKey === 'purple'),
    [highlights]
  );

  const definitionHighlights = useMemo(
    () => highlights.filter((h) => h.colorKey === 'blue'),
    [highlights]
  );

  const unresolvedQuestions = useMemo(() => {
    const pinkHl = highlights.filter((h) => h.colorKey === 'pink');
    const qNotes = notes.filter((n) => n.category === 'question');
    return { pinkHl, qNotes };
  }, [highlights, notes]);

  const revisionAndImportantNotes = useMemo(
    () =>
      notes.filter(
        (n) =>
          n.category === 'revision' ||
          n.category === 'important' ||
          n.category === 'definition'
      ),
    [notes]
  );

  const sectionsNeedingReview = useMemo(
    () =>
      CHAPTER_1_SECTIONS.filter(
        (s) => progress.sectionStatuses[s.id] === 'needs_review'
      ),
    [progress.sectionStatuses]
  );

  const handleExportReviewGuide = () => {
    const lines: string[] = [
      `# Đề cương Ôn tập Cá nhân — ${CHAPTER_1_META.titleVi}`,
      `Giáo trình: ${CHAPTER_1_META.sourceBook} (${CHAPTER_1_META.author})`,
      `Ngày tổng hợp: ${new Date().toLocaleDateString('vi-VN')}`,
      '',
    ];

    if (sectionsNeedingReview.length > 0) {
      lines.push(`## 1. Mục đánh dấu cần ôn lại (${sectionsNeedingReview.length})`);
      for (const sec of sectionsNeedingReview) {
        lines.push(`- ${sec.number}: ${sec.titleVi} (Trang ${sec.startDigitalPage} · ${sec.originalPageRange})`);
      }
      lines.push('');
    }

    lines.push(`## 2. Khái niệm & Lập luận cốt lõi đã đánh dấu (${keyHighlights.length})`);
    if (keyHighlights.length === 0) {
      lines.push('- Chưa có đoạn đánh dấu màu vàng hoặc tím.');
    } else {
      for (const hl of keyHighlights) {
        lines.push(`- **[${palette[hl.colorKey].labelVi} · Trang ${hl.pageNumber}]** "${hl.selectedText}"`);
      }
    }
    lines.push('');

    lines.push(`## 3. Định nghĩa & Thuật ngữ trọng tâm`);
    if (definitionHighlights.length > 0) {
      for (const hl of definitionHighlights) {
        lines.push(`- **[Định nghĩa đánh dấu · Trang ${hl.pageNumber}]** "${hl.selectedText}"`);
      }
    }
    for (const term of CHAPTER_1_TERMINOLOGY) {
      lines.push(`- **${term.viTerm} (${term.enTerm})**: ${term.definitionVi} *(Tr. ${term.firstOccurrenceDigitalPage})*`);
    }
    lines.push('');

    lines.push(`## 4. Câu hỏi chưa giải đáp & Điểm cần làm rõ`);
    for (const hl of unresolvedQuestions.pinkHl) {
      lines.push(`- **[Đoạn cần hỏi · Trang ${hl.pageNumber}]** "${hl.selectedText}"`);
    }
    for (const qn of unresolvedQuestions.qNotes) {
      lines.push(`- **${qn.title || 'Câu hỏi'}**${qn.pageNumber ? ` (Trang ${qn.pageNumber})` : ''}: ${qn.content}`);
    }
    lines.push('');

    lines.push(`## 5. Ghi chú ôn tập & Tổng hợp (${revisionAndImportantNotes.length})`);
    for (const note of revisionAndImportantNotes) {
      lines.push(`### ${note.title || 'Ghi chú ôn tập'} (${NOTE_CATEGORY_META[note.category].labelVi})`);
      if (note.pageNumber) lines.push(`- Trang ${note.pageNumber}`);
      if (note.passageExcerpt) lines.push(`> "${note.passageExcerpt}"`);
      lines.push(note.content);
      lines.push('');
    }

    const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `de-cuong-on-tap-chuong-1-${new Date().toISOString().slice(0, 10)}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const tabs: { id: ReviewGroupFilter; label: string }[] = [
    { id: 'all', label: 'Tất cả' },
    { id: 'key_args', label: `Ý chính (${keyHighlights.length})` },
    { id: 'definitions', label: 'Định nghĩa' },
    {
      id: 'questions',
      label: `Cần hỏi (${unresolvedQuestions.pinkHl.length + unresolvedQuestions.qNotes.length})`,
    },
    { id: 'notes', label: `Ghi chú ôn tập (${revisionAndImportantNotes.length})` },
  ];

  return (
    <div className="space-y-4">
      {/* Header Summary + Export */}
      <div className="rounded border border-[#DED6C6] bg-[#F4EFE3] p-3.5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#9B1B30]">
              Tổng hợp ôn tập Chương 1
            </h3>
            <p className="mt-0.5 text-[11px] leading-relaxed text-[#665E54]">
              Tập hợp tự động các ý chính, định nghĩa, câu hỏi tồn đọng và ghi chú ôn thi từ quá trình đọc.
            </p>
          </div>
          <button
            type="button"
            onClick={handleExportReviewGuide}
            className="inline-flex items-center gap-1 rounded border border-[#CFC5B1] bg-[#FBF8F1] px-2.5 py-1.5 text-[11px] font-medium text-[#1E1B18] hover:bg-[#EFE9DA] shrink-0 cursor-pointer"
          >
            <Download className="h-3.5 w-3.5 text-[#9B1B30]" />
            <span>Xuất đề cương .md</span>
          </button>
        </div>

        {sectionsNeedingReview.length > 0 && (
          <div className="mt-2.5 border-t border-[#DED6C6] pt-2">
            <div className="text-[11px] font-semibold text-[#9B1B30]">
              Mục đánh dấu "Cần ôn lại" ({sectionsNeedingReview.length}):
            </div>
            <div className="mt-1 flex flex-wrap gap-1.5">
              {sectionsNeedingReview.map((sec) => (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => onJumpToPage(sec.startDigitalPage)}
                  className="inline-flex items-center gap-1 rounded border border-[#9B1B30]/35 bg-[#FBF8F1] px-2 py-0.5 text-[11px] font-medium text-[#1E1B18] hover:border-[#9B1B30] hover:text-[#9B1B30] cursor-pointer"
                >
                  <span>{sec.titleVi}</span>
                  <span className="font-mono text-[#7A7064]">Tr.{sec.startDigitalPage}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Group Tabs */}
      <div className="flex flex-wrap gap-1.5">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setGroupFilter(tab.id)}
            className={`rounded px-2.5 py-1 text-xs font-medium cursor-pointer ${
              groupFilter === tab.id
                ? 'bg-[#9B1B30] text-white'
                : 'bg-[#EFE9DA] text-[#4E463E] hover:bg-[#E5DEC9]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* 1. Key Arguments & Important Highlights */}
      {(groupFilter === 'all' || groupFilter === 'key_args') && (
        <section className="space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.1em] text-[#574F46]">
            <Highlighter className="h-3.5 w-3.5 text-[#9B1B30]" />
            <span>Khái niệm & Lập luận trọng tâm ({keyHighlights.length})</span>
          </div>

          {keyHighlights.length === 0 ? (
            <p className="rounded border border-dashed border-[#D4CBB8] bg-[#FBF8F1] p-3 text-xs text-[#7A7064]">
              Hãy đánh dấu các đoạn bằng màu Vàng (Khái niệm quan trọng) hoặc Tím (Lập luận chính) để tổng hợp tại đây.
            </p>
          ) : (
            <div className="space-y-2">
              {keyHighlights.map((hl) => {
                const cfg = palette[hl.colorKey];
                const sec = getSectionById(hl.sectionId);
                return (
                  <div
                    key={hl.id}
                    className="rounded border border-[#DED6C6] bg-[#FBF8F1] p-2.5"
                  >
                    <div className="flex items-center justify-between text-[11px] text-[#665E54]">
                      <span>
                        <strong className="text-[#1E1B18]">{cfg.labelVi}</strong>
                        {sec ? ` · ${sec.titleVi}` : ''}
                      </span>
                      <button
                        type="button"
                        onClick={() => onJumpToPage(hl.pageNumber, hl.blockId)}
                        className="inline-flex items-center gap-0.5 font-medium text-[#9B1B30] hover:underline cursor-pointer"
                      >
                        <span className="font-mono tabular-nums">Tr. {hl.pageNumber}</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </button>
                    </div>
                    <p
                      style={{ backgroundColor: `${cfg.bgHex}45` }}
                      className="font-editorial-body mt-1.5 rounded px-2 py-1 text-[13px] leading-relaxed text-[#1E1B18]"
                    >
                      "{hl.selectedText}"
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* 2. Definitions */}
      {(groupFilter === 'all' || groupFilter === 'definitions') && (
        <section className="space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.1em] text-[#574F46]">
            <BookOpen className="h-3.5 w-3.5 text-[#9B1B30]" />
            <span>
              Định nghĩa chuẩn ({definitionHighlights.length} đánh dấu ·{' '}
              {CHAPTER_1_TERMINOLOGY.length} khái niệm chương)
            </span>
          </div>

          {definitionHighlights.map((hl) => (
            <div
              key={hl.id}
              className="rounded border border-[#DED6C6] bg-[#FBF8F1] p-2.5"
            >
              <div className="flex items-center justify-between text-[11px] text-[#665E54]">
                <span className="font-semibold text-[#1E1B18]">Đoạn định nghĩa đã đánh dấu</span>
                <button
                  type="button"
                  onClick={() => onJumpToPage(hl.pageNumber, hl.blockId)}
                  className="inline-flex items-center gap-0.5 font-medium text-[#9B1B30] hover:underline cursor-pointer"
                >
                  <span className="font-mono tabular-nums">Tr. {hl.pageNumber}</span>
                  <ArrowUpRight className="h-3 w-3" />
                </button>
              </div>
              <p
                style={{ backgroundColor: `${palette.blue.bgHex}45` }}
                className="font-editorial-body mt-1.5 rounded px-2 py-1 text-[13px] leading-relaxed text-[#1E1B18]"
              >
                "{hl.selectedText}"
              </p>
            </div>
          ))}

          <div className="rounded border border-[#DED6C6] bg-[#FBF8F1] divide-y divide-[#ECE5D5]">
            {CHAPTER_1_TERMINOLOGY.map((term) => (
              <div key={term.id} className="p-2.5">
                <div className="flex items-baseline justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenTerm(term.id)}
                    className="text-left text-xs font-bold text-[#9B1B30] hover:underline cursor-pointer"
                  >
                    {term.viTerm}{' '}
                    <span className="font-normal italic text-[#665E54]">({term.enTerm})</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onJumpToPage(term.firstOccurrenceDigitalPage)}
                    className="font-mono text-[11px] tabular-nums text-[#665E54] hover:text-[#9B1B30] shrink-0 cursor-pointer"
                  >
                    Tr. {term.firstOccurrenceDigitalPage}
                  </button>
                </div>
                <p className="mt-0.5 text-xs leading-relaxed text-[#4E463E]">
                  {term.definitionVi}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 3. Unresolved Questions */}
      {(groupFilter === 'all' || groupFilter === 'questions') && (
        <section className="space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.1em] text-[#574F46]">
            <HelpCircle className="h-3.5 w-3.5 text-[#9B1B30]" />
            <span>
              Câu hỏi chưa giải đáp ({unresolvedQuestions.pinkHl.length + unresolvedQuestions.qNotes.length})
            </span>
          </div>

          {unresolvedQuestions.pinkHl.length === 0 && unresolvedQuestions.qNotes.length === 0 ? (
            <p className="rounded border border-dashed border-[#D4CBB8] bg-[#FBF8F1] p-3 text-xs text-[#7A7064]">
              Chưa có câu hỏi tồn đọng. Đánh dấu màu Hồng hoặc tạo ghi chú phân loại "Câu hỏi" khi gặp điểm chưa rõ.
            </p>
          ) : (
            <div className="space-y-2">
              {unresolvedQuestions.pinkHl.map((hl) => (
                <div key={hl.id} className="rounded border border-[#DED6C6] bg-[#FBF8F1] p-2.5">
                  <div className="flex items-center justify-between text-[11px] text-[#665E54]">
                    <span className="font-semibold text-[#1E1B18]">Đoạn cần làm rõ</span>
                    <button
                      type="button"
                      onClick={() => onJumpToPage(hl.pageNumber, hl.blockId)}
                      className="inline-flex items-center gap-0.5 font-medium text-[#9B1B30] hover:underline cursor-pointer"
                    >
                      <span className="font-mono tabular-nums">Tr. {hl.pageNumber}</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </button>
                  </div>
                  <p
                    style={{ backgroundColor: `${palette.pink.bgHex}45` }}
                    className="font-editorial-body mt-1.5 rounded px-2 py-1 text-[13px] leading-relaxed text-[#1E1B18]"
                  >
                    "{hl.selectedText}"
                  </p>
                </div>
              ))}

              {unresolvedQuestions.qNotes.map((note) => (
                <div key={note.id} className="rounded border border-[#DED6C6] bg-[#FBF8F1] p-2.5">
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-semibold text-[#9B1B30]">
                      {note.title || 'Câu hỏi nghiên cứu'}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onEditNote(note.id)}
                        className="text-[#4E463E] hover:text-[#9B1B30] hover:underline cursor-pointer"
                      >
                        Sửa ghi chú
                      </button>
                      {note.pageNumber && (
                        <button
                          type="button"
                          onClick={() => onJumpToPage(note.pageNumber!, note.blockId)}
                          className="font-mono text-[#9B1B30] hover:underline cursor-pointer"
                        >
                          Tr. {note.pageNumber}
                        </button>
                      )}
                    </div>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#1E1B18] whitespace-pre-line">
                    {note.content || 'Chưa có nội dung chi tiết.'}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* 4. Revision & Important Notes */}
      {(groupFilter === 'all' || groupFilter === 'notes') && (
        <section className="space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.1em] text-[#574F46]">
            <StickyNote className="h-3.5 w-3.5 text-[#9B1B30]" />
            <span>Ghi chú ôn tập & Quan trọng ({revisionAndImportantNotes.length})</span>
          </div>

          {revisionAndImportantNotes.length === 0 ? (
            <p className="rounded border border-dashed border-[#D4CBB8] bg-[#FBF8F1] p-3 text-xs text-[#7A7064]">
              Các ghi chú thuộc nhóm "Ôn tập", "Quan trọng" hoặc "Định nghĩa" sẽ xuất hiện ở đây.
            </p>
          ) : (
            <div className="space-y-2">
              {revisionAndImportantNotes.map((note) => (
                <div key={note.id} className="rounded border border-[#DED6C6] bg-[#FBF8F1] p-2.5">
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-semibold text-[#1E1B18]">
                      {note.title || 'Ghi chú ôn tập'} ·{' '}
                      <span className="text-[#9B1B30]">
                        {NOTE_CATEGORY_META[note.category].labelVi}
                      </span>
                    </span>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => onEditNote(note.id)}
                        className="text-[#4E463E] hover:text-[#9B1B30] hover:underline cursor-pointer"
                      >
                        Mở
                      </button>
                      {note.pageNumber && (
                        <button
                          type="button"
                          onClick={() => onJumpToPage(note.pageNumber!, note.blockId)}
                          className="font-mono text-[#9B1B30] hover:underline cursor-pointer"
                        >
                          Tr. {note.pageNumber}
                        </button>
                      )}
                    </div>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#4E463E] line-clamp-4 whitespace-pre-line">
                    {note.content}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
};
