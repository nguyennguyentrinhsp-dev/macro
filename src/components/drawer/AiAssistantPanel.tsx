import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  BookOpenCheck,
  Check,
  Loader2,
  Send,
  Sparkles,
  StickyNote,
} from 'lucide-react';
import {
  getPageByNumber,
  getSectionById,
  getSurroundingContextForBlock,
} from '../../data/chapter1';
import type { NoteCategory, NoteType } from '../../types/book';

export interface AiPassageContext {
  text: string;
  blockId?: string;
  sectionId: string;
  pageNumber: number;
  originalPageRef?: string;
  englishOriginal?: string;
}

type AssistMode =
  | 'explain'
  | 'key_ideas'
  | 'note_prompts'
  | 'study_note'
  | 'clarify_terms'
  | 'custom_question';

interface AiAssistantPanelProps {
  currentPage: number;
  aiContext: AiPassageContext | null;
  onClearContext: () => void;
  onSaveAsStudyNote: (input: {
    type: NoteType;
    blockId?: string;
    pageNumber?: number;
    sectionId?: string;
    passageExcerpt?: string;
    category: NoteCategory;
    title: string;
    content: string;
  }) => void;
  onOpenNotesTab: () => void;
}

const ACTION_MODES: { id: Exclude<AssistMode, 'custom_question'>; label: string }[] = [
  { id: 'explain', label: 'Giải thích đoạn văn' },
  { id: 'key_ideas', label: 'Xác định ý chính' },
  { id: 'note_prompts', label: 'Gợi ý câu hỏi ghi chú' },
  { id: 'study_note', label: 'Tạo ghi chú học tập' },
  { id: 'clarify_terms', label: 'Làm rõ thuật ngữ' },
];

function renderMarkdownOutput(text: string): React.ReactNode {
  const lines = text.split('\n');
  const formatInline = (txt: string) => {
    const tokens = txt.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
    return tokens.map((tok, i) => {
      if (tok.startsWith('**') && tok.endsWith('**')) {
        return (
          <strong key={i} className="font-semibold text-[#1E1B18]">
            {tok.slice(2, -2)}
          </strong>
        );
      }
      if (tok.startsWith('*') && tok.endsWith('*')) {
        return <em key={i}>{tok.slice(1, -1)}</em>;
      }
      return <React.Fragment key={i}>{tok}</React.Fragment>;
    });
  };

  return (
    <div className="space-y-1.5 text-[13px] leading-relaxed text-[#2A2521]">
      {lines.map((line, idx) => {
        const trimmed = line.trim();
        if (!trimmed) {
          return <div key={idx} className="h-1" />;
        }
        if (trimmed.startsWith('### ')) {
          return (
            <h5
              key={idx}
              className="pt-1.5 font-editorial-display text-base font-bold text-[#9B1B30]"
            >
              {formatInline(trimmed.slice(4))}
            </h5>
          );
        }
        if (trimmed.startsWith('## ') || trimmed.startsWith('# ')) {
          const clean = trimmed.replace(/^#+\s+/, '');
          return (
            <h4
              key={idx}
              className="pt-2 font-editorial-display text-[17px] font-bold text-[#9B1B30]"
            >
              {formatInline(clean)}
            </h4>
          );
        }
        if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
          return (
            <div key={idx} className="flex gap-2 pl-1.5">
              <span className="text-[#9B1B30]">•</span>
              <span>{formatInline(trimmed.slice(2))}</span>
            </div>
          );
        }
        if (/^\d+\.\s/.test(trimmed)) {
          const dotIdx = trimmed.indexOf('. ');
          return (
            <div key={idx} className="flex gap-2 pl-1.5">
              <span className="font-mono text-xs font-semibold text-[#9B1B30]">
                {trimmed.slice(0, dotIdx + 1)}
              </span>
              <span>{formatInline(trimmed.slice(dotIdx + 2))}</span>
            </div>
          );
        }
        return <p key={idx}>{formatInline(trimmed)}</p>;
      })}
    </div>
  );
}

export const AiAssistantPanel: React.FC<AiAssistantPanelProps> = ({
  currentPage,
  aiContext,
  onClearContext,
  onSaveAsStudyNote,
  onOpenNotesTab,
}) => {
  const [passageText, setPassageText] = useState('');
  const [customQuestion, setCustomQuestion] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [activeMode, setActiveMode] = useState<AssistMode | null>(null);
  const [answer, setAnswer] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    if (aiContext?.text) {
      setPassageText(aiContext.text);
      setAnswer('');
      setErrorMsg(null);
      setSavedNotice(false);
    }
  }, [aiContext]);

  const handleLoadCurrentPageSummary = () => {
    const page = getPageByNumber(currentPage);
    if (!page) return;
    const excerpt = page.blocks
      .filter((b) => b.viText && b.viText.trim().length > 20)
      .slice(0, 3)
      .map((b) => b.viText)
      .join('\n\n');
    setPassageText(excerpt);
    setErrorMsg(null);
    setSavedNotice(false);
  };

  const runAssist = async (mode: AssistMode) => {
    const cleanText = passageText.trim();
    if (!cleanText) {
      setErrorMsg(
        'Vui lòng bôi đen một đoạn văn trên trang sách, hoặc nhấn "Nạp nội dung trang hiện tại".'
      );
      return;
    }
    if (mode === 'custom_question' && !customQuestion.trim()) {
      setErrorMsg('Vui lòng nhập câu hỏi cụ thể của bạn.');
      return;
    }

    setIsLoading(true);
    setActiveMode(mode);
    setErrorMsg(null);
    setSavedNotice(false);

    const activeSectionId = aiContext?.sectionId || getPageByNumber(currentPage)?.sectionId || 'intro';
    const section = getSectionById(activeSectionId);
    const surrounding = aiContext?.blockId
      ? getSurroundingContextForBlock(aiContext.blockId)
      : undefined;

    try {
      const response = await fetch('/api/ai/assist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode,
          selectedText: cleanText,
          sectionTitle: section ? `${section.number} · ${section.titleVi}` : undefined,
          originalPageRef:
            aiContext?.originalPageRef || getPageByNumber(currentPage)?.originalPageRange,
          surroundingContext: surrounding,
          englishOriginal: aiContext?.englishOriginal,
          customQuestion: mode === 'custom_question' ? customQuestion.trim() : undefined,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data?.error || 'Yêu cầu phân tích AI không thành công.');
      }
      setAnswer(data.answer || '');
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Không thể kết nối tới trợ lý học thuật AI.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveNote = () => {
    if (!answer.trim()) return;
    const modeLabel =
      ACTION_MODES.find((m) => m.id === activeMode)?.label || 'Hỏi đáp AI';
    const sectionId = aiContext?.sectionId || getPageByNumber(currentPage)?.sectionId;
    const pageNum = aiContext?.pageNumber || currentPage;

    onSaveAsStudyNote({
      type: aiContext?.blockId ? 'margin' : 'general',
      blockId: aiContext?.blockId,
      pageNumber: pageNum,
      sectionId,
      passageExcerpt: passageText.trim().slice(0, 260),
      category: activeMode === 'clarify_terms' ? 'definition' : 'interpretation',
      title: `Ghi chú AI: ${modeLabel}`,
      content: answer.trim(),
    });
    setSavedNotice(true);
  };

  const sectionMeta = aiContext
    ? getSectionById(aiContext.sectionId)
    : getSectionById(getPageByNumber(currentPage)?.sectionId || 'intro');

  return (
    <div className="space-y-4">
      {/* Grounding Policy Notice */}
      <div className="rounded border border-[#DED6C6] bg-[#F4EFE3] p-3">
        <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#9B1B30]">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Trợ lý Phân tích Học thuật</span>
        </div>
        <p className="mt-1 text-[11px] leading-relaxed text-[#574F46]">
          Mọi phân tích luôn phân tách rạch ròi 3 lớp: thông tin trực tiếp từ Chương 1, diễn giải học thuật và giải thích bổ sung bên ngoài (nếu có).
        </p>
      </div>

      {/* Selected Passage Input / Context */}
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <label
            htmlFor="ai-passage-input"
            className="text-xs font-semibold text-[#1E1B18]"
          >
            Đoạn văn cần phân tích
          </label>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleLoadCurrentPageSummary}
              className="inline-flex items-center gap-1 text-[11px] font-medium text-[#9B1B30] hover:underline cursor-pointer"
            >
              <BookOpenCheck className="h-3 w-3" />
              <span>Nạp trang {currentPage}</span>
            </button>
            {passageText && (
              <button
                type="button"
                onClick={() => {
                  setPassageText('');
                  onClearContext();
                }}
                className="text-[11px] text-[#7A7064] hover:text-[#1E1B18] cursor-pointer"
              >
                Xóa
              </button>
            )}
          </div>
        </div>

        {sectionMeta && (
          <div className="text-[11px] text-[#665E54]">
            Bối cảnh: <span className="font-medium text-[#1E1B18]">{sectionMeta.titleVi}</span> ·{' '}
            <span className="font-mono tabular-nums">
              Trang {aiContext?.pageNumber || currentPage}
            </span>
          </div>
        )}

        <textarea
          id="ai-passage-input"
          rows={4}
          value={passageText}
          onChange={(e) => setPassageText(e.target.value)}
          placeholder="Bôi đen một đoạn văn trên trang sách rồi chọn 'Hỏi AI', hoặc dán/nhập đoạn cần giải thích tại đây..."
          className="w-full rounded border border-[#D4CBB8] bg-white p-2.5 font-editorial-body text-[13px] leading-relaxed text-[#1E1B18] placeholder:font-sans placeholder:text-xs placeholder:text-[#9A8F80] focus:border-[#9B1B30] focus:outline-none"
        />
      </div>

      {/* 5 Study Support Action Buttons */}
      <div className="space-y-1.5">
        <div className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#574F46]">
          Tác vụ hỗ trợ đọc sâu
        </div>
        <div className="flex flex-wrap gap-1.5">
          {ACTION_MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              disabled={isLoading}
              onClick={() => runAssist(m.id)}
              className={`rounded border px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer disabled:opacity-50 ${
                activeMode === m.id && answer
                  ? 'border-[#9B1B30] bg-[#9B1B30] text-white'
                  : 'border-[#D4CBB8] bg-[#FBF8F1] text-[#1E1B18] hover:border-[#9B1B30] hover:text-[#9B1B30]'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {/* Custom Question Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          runAssist('custom_question');
        }}
        className="flex gap-1.5"
      >
        <input
          type="text"
          value={customQuestion}
          onChange={(e) => setCustomQuestion(e.target.value)}
          placeholder="Đặt câu hỏi riêng về đoạn trích này..."
          className="flex-1 rounded border border-[#D4CBB8] bg-white px-2.5 py-1.5 text-xs text-[#1E1B18] placeholder:text-[#9A8F80] focus:border-[#9B1B30] focus:outline-none"
        />
        <button
          type="submit"
          disabled={isLoading}
          className="inline-flex items-center gap-1 rounded bg-[#9B1B30] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#7A1425] disabled:opacity-50 cursor-pointer"
        >
          <Send className="h-3.5 w-3.5" />
          <span>Hỏi</span>
        </button>
      </form>

      {/* Loading / Error / Output */}
      {isLoading && (
        <div className="flex items-center gap-2 rounded border border-[#DED6C6] bg-[#FBF8F1] p-4 text-xs text-[#574F46]">
          <Loader2 className="h-4 w-4 animate-spin text-[#9B1B30]" />
          <span>Đang đối chiếu với văn bản Chương 1 và phân tích...</span>
        </div>
      )}

      {errorMsg && (
        <div className="flex items-start gap-2 rounded border border-[#9B1B30]/40 bg-[#9B1B30]/10 p-3 text-xs text-[#7A1425]">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {!isLoading && answer && (
        <div className="rounded border border-[#D4CBB8] bg-[#FBF8F1] p-3.5 space-y-3">
          <div className="flex items-center justify-between border-b border-[#E5DEC9] pb-2">
            <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#9B1B30]">
              Kết quả phân tích
            </span>
            <button
              type="button"
              onClick={handleSaveNote}
              className="inline-flex items-center gap-1 rounded border border-[#9B1B30] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#9B1B30] hover:bg-[#9B1B30] hover:text-white transition-colors cursor-pointer"
            >
              {savedNotice ? (
                <>
                  <Check className="h-3 w-3" />
                  <span>Đã lưu vào Ghi chú</span>
                </>
              ) : (
                <>
                  <StickyNote className="h-3 w-3" />
                  <span>Lưu thành ghi chú học tập</span>
                </>
              )}
            </button>
          </div>

          {renderMarkdownOutput(answer)}

          {savedNotice && (
            <div className="flex items-center justify-between border-t border-[#E5DEC9] pt-2 text-[11px] text-emerald-800">
              <span>Ghi chú đã được lưu vào sổ tay học tập của bạn.</span>
              <button
                type="button"
                onClick={onOpenNotesTab}
                className="font-semibold text-[#9B1B30] hover:underline cursor-pointer"
              >
                Mở sổ tay ghi chú →
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
