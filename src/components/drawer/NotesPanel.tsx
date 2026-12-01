import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Bold,
  CheckSquare,
  Download,
  Heading2,
  Italic,
  List,
  ListOrdered,
  Plus,
  Search,
  Trash2,
} from 'lucide-react';
import { NOTE_CATEGORY_META, type SaveStatus } from '../../hooks/useStudyStore';
import type { NoteCategory, StudyNote } from '../../types/book';

interface NotesPanelProps {
  notes: StudyNote[];
  saveStatus: SaveStatus;
  activeEditingNoteId: string | null;
  onSelectNote: (noteId: string | null) => void;
  onCreateGeneralNote: () => void;
  onUpdateNote: (
    noteId: string,
    updates: Partial<Pick<StudyNote, 'title' | 'content' | 'category'>>
  ) => void;
  onDeleteNote: (noteId: string) => void;
  onJumpToNotePassage: (note: StudyNote) => void;
  onExportMarkdown: () => void;
}

const NOTE_TYPE_LABEL: Record<StudyNote['type'], string> = {
  highlight: 'Gắn với đánh dấu',
  margin: 'Ghi chú lề / đoạn',
  general: 'Ghi chú chung chương',
};

/**
 * Renders lightweight markdown (headings, bold, italic, bullet/numbered lists, interactive checklists)
 */
function renderFormattedContent(
  content: string,
  onToggleChecklist?: (lineIndex: number) => void
): React.ReactNode {
  const lines = content.split('\n');
  return (
    <div className="space-y-1 text-[13px] leading-relaxed text-[#1E1B18]">
      {lines.map((line, idx) => {
        const formatInline = (txt: string) => {
          const tokens = txt.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
          return tokens.map((tok, ti) => {
            if (tok.startsWith('**') && tok.endsWith('**')) {
              return <strong key={ti}>{tok.slice(2, -2)}</strong>;
            }
            if (tok.startsWith('*') && tok.endsWith('*')) {
              return <em key={ti}>{tok.slice(1, -1)}</em>;
            }
            return <React.Fragment key={ti}>{tok}</React.Fragment>;
          });
        };

        if (line.startsWith('## ')) {
          return (
            <h5 key={idx} className="pt-1 font-editorial-display text-base font-bold text-[#9B1B30]">
              {formatInline(line.slice(3))}
            </h5>
          );
        }
        if (line.startsWith('- [ ] ') || line.startsWith('- [x] ')) {
          const checked = line.startsWith('- [x] ');
          return (
            <label key={idx} className="flex items-start gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={checked}
                onChange={() => onToggleChecklist?.(idx)}
                className="mt-1 accent-[#9B1B30] cursor-pointer"
              />
              <span className={checked ? 'line-through text-[#8A7F72]' : ''}>
                {formatInline(line.slice(6))}
              </span>
            </label>
          );
        }
        if (line.startsWith('- ')) {
          return (
            <div key={idx} className="flex gap-2 pl-2">
              <span className="text-[#9B1B30]">•</span>
              <span>{formatInline(line.slice(2))}</span>
            </div>
          );
        }
        if (/^\d+\.\s/.test(line)) {
          const dotIdx = line.indexOf('. ');
          return (
            <div key={idx} className="flex gap-2 pl-2">
              <span className="font-mono text-xs font-semibold text-[#9B1B30]">
                {line.slice(0, dotIdx + 1)}
              </span>
              <span>{formatInline(line.slice(dotIdx + 2))}</span>
            </div>
          );
        }
        if (!line.trim()) {
          return <div key={idx} className="h-1.5" />;
        }
        return <p key={idx}>{formatInline(line)}</p>;
      })}
    </div>
  );
}

export const NotesPanel: React.FC<NotesPanelProps> = ({
  notes,
  saveStatus,
  activeEditingNoteId,
  onSelectNote,
  onCreateGeneralNote,
  onUpdateNote,
  onDeleteNote,
  onJumpToNotePassage,
  onExportMarkdown,
}) => {
  const [categoryFilter, setCategoryFilter] = useState<'all' | NoteCategory>('all');
  const [query, setQuery] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const activeNote = useMemo(
    () => notes.find((n) => n.id === activeEditingNoteId) || null,
    [notes, activeEditingNoteId]
  );

  const filteredNotes = useMemo(() => {
    const q = query.trim().toLowerCase();
    return notes.filter((n) => {
      if (categoryFilter !== 'all' && n.category !== categoryFilter) return false;
      if (
        q &&
        !n.title.toLowerCase().includes(q) &&
        !n.content.toLowerCase().includes(q) &&
        !(n.passageExcerpt || '').toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [notes, categoryFilter, query]);

  const insertFormat = (prefix: string, suffix = '', linePrefix = false) => {
    if (!activeNote || !textareaRef.current) return;
    const el = textareaRef.current;
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const val = activeNote.content;

    let nextContent: string;
    if (linePrefix) {
      const lineStart = val.lastIndexOf('\n', start - 1) + 1;
      nextContent = val.slice(0, lineStart) + prefix + val.slice(lineStart);
    } else {
      const selected = val.slice(start, end) || 'nội dung';
      nextContent = val.slice(0, start) + prefix + selected + suffix + val.slice(end);
    }
    onUpdateNote(activeNote.id, { content: nextContent });
    window.requestAnimationFrame(() => el.focus());
  };

  const handleToggleChecklistLine = (note: StudyNote, lineIdx: number) => {
    const lines = note.content.split('\n');
    const line = lines[lineIdx];
    if (!line) return;
    if (line.startsWith('- [ ] ')) {
      lines[lineIdx] = '- [x] ' + line.slice(6);
    } else if (line.startsWith('- [x] ')) {
      lines[lineIdx] = '- [ ] ' + line.slice(6);
    }
    onUpdateNote(note.id, { content: lines.join('\n') });
  };

  const categories = Object.keys(NOTE_CATEGORY_META) as NoteCategory[];

  return (
    <div className="space-y-4">
      {/* Top Action + Autosave Status */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onCreateGeneralNote}
          className="inline-flex items-center gap-1.5 rounded bg-[#9B1B30] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#7A1425] cursor-pointer"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Ghi chú chương mới</span>
        </button>

        <div className="flex items-center gap-2.5">
          <span className="text-[11px] font-medium text-[#665E54]">
            {saveStatus === 'saving' ? 'Đang lưu...' : 'Đã lưu'}
          </span>
          <button
            type="button"
            onClick={onExportMarkdown}
            className="inline-flex items-center gap-1 rounded border border-[#D4CBB8] bg-[#FBF8F1] px-2.5 py-1 text-xs font-medium text-[#1E1B18] hover:bg-[#EFE9DA] cursor-pointer"
            title="Xuất sổ tay ghi chú dạng Markdown"
          >
            <Download className="h-3.5 w-3.5 text-[#9B1B30]" />
            <span>Xuất .md</span>
          </button>
        </div>
      </div>

      {/* Active Note Rich Editor */}
      {activeNote && (
        <div className="rounded border border-[#9B1B30]/40 bg-[#FBF8F1] p-3.5 shadow-sm space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-semibold text-[#9B1B30]">
              {NOTE_TYPE_LABEL[activeNote.type]}
              {activeNote.pageNumber ? ` · Trang ${activeNote.pageNumber}` : ''}
            </span>
            <button
              type="button"
              onClick={() => onSelectNote(null)}
              className="text-xs font-medium text-[#665E54] hover:text-[#1E1B18] cursor-pointer"
            >
              Xong
            </button>
          </div>

          {activeNote.passageExcerpt && (
            <div className="rounded border border-[#E5DEC9] bg-[#F4EFE3] px-2.5 py-1.5 font-editorial-body text-xs italic text-[#4E463E]">
              "{activeNote.passageExcerpt}"
            </div>
          )}

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            <input
              type="text"
              value={activeNote.title}
              onChange={(e) => onUpdateNote(activeNote.id, { title: e.target.value })}
              placeholder="Tiêu đề ghi chú..."
              className="sm:col-span-2 rounded border border-[#D4CBB8] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#1E1B18] focus:border-[#9B1B30] focus:outline-none"
            />
            <select
              value={activeNote.category}
              onChange={(e) =>
                onUpdateNote(activeNote.id, {
                  category: e.target.value as NoteCategory,
                })
              }
              className="rounded border border-[#D4CBB8] bg-white px-2 py-1.5 text-xs text-[#1E1B18] focus:border-[#9B1B30] focus:outline-none cursor-pointer"
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {NOTE_CATEGORY_META[c].labelVi}
                </option>
              ))}
            </select>
          </div>

          {/* Formatting Toolbar */}
          <div className="flex flex-wrap items-center gap-1 border-y border-[#E5DEC9] py-1">
            <button
              type="button"
              onClick={() => insertFormat('**', '**')}
              className="rounded p-1.5 text-[#4E463E] hover:bg-[#EFE9DA] cursor-pointer"
              title="In đậm"
            >
              <Bold className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => insertFormat('*', '*')}
              className="rounded p-1.5 text-[#4E463E] hover:bg-[#EFE9DA] cursor-pointer"
              title="In nghiêng"
            >
              <Italic className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => insertFormat('## ', '', true)}
              className="rounded p-1.5 text-[#4E463E] hover:bg-[#EFE9DA] cursor-pointer"
              title="Tiêu đề nhỏ"
            >
              <Heading2 className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => insertFormat('- ', '', true)}
              className="rounded p-1.5 text-[#4E463E] hover:bg-[#EFE9DA] cursor-pointer"
              title="Danh sách gạch đầu dòng"
            >
              <List className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => insertFormat('1. ', '', true)}
              className="rounded p-1.5 text-[#4E463E] hover:bg-[#EFE9DA] cursor-pointer"
              title="Danh sách đánh số"
            >
              <ListOrdered className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => insertFormat('- [ ] ', '', true)}
              className="rounded p-1.5 text-[#4E463E] hover:bg-[#EFE9DA] cursor-pointer"
              title="Danh sách kiểm (Checklist)"
            >
              <CheckSquare className="h-3.5 w-3.5" />
            </button>
          </div>

          <textarea
            ref={textareaRef}
            rows={5}
            value={activeNote.content}
            onChange={(e) => onUpdateNote(activeNote.id, { content: e.target.value })}
            placeholder="Nhập nội dung phân tích, câu hỏi hoặc tóm tắt của bạn... (Hỗ trợ **đậm**, *nghiêng*, danh sách - , 1. , - [ ] )"
            className="w-full rounded border border-[#D4CBB8] bg-white p-2.5 text-xs leading-relaxed text-[#1E1B18] focus:border-[#9B1B30] focus:outline-none"
          />
        </div>
      )}

      {/* Search & Category Filter */}
      <div className="space-y-2">
        <div className="relative">
          <Search className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 text-[#8A7F72]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm kiếm trong ghi chú..."
            className="w-full rounded border border-[#D4CBB8] bg-white py-1.5 pl-8 pr-3 text-xs text-[#1E1B18] placeholder:text-[#9A8F80] focus:border-[#9B1B30] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setCategoryFilter('all')}
            className={`rounded px-2.5 py-1 text-xs font-medium cursor-pointer ${
              categoryFilter === 'all'
                ? 'bg-[#9B1B30] text-white'
                : 'bg-[#EFE9DA] text-[#4E463E] hover:bg-[#E5DEC9]'
            }`}
          >
            Tất cả ({notes.length})
          </button>
          {categories.map((cat) => {
            const cnt = notes.filter((n) => n.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`rounded px-2 py-1 text-xs font-medium cursor-pointer ${
                  categoryFilter === cat
                    ? 'bg-[#9B1B30] text-white'
                    : 'bg-[#EFE9DA] text-[#4E463E] hover:bg-[#E5DEC9]'
                }`}
              >
                {NOTE_CATEGORY_META[cat].shortVi} ({cnt})
              </button>
            );
          })}
        </div>
      </div>

      {/* Notes List */}
      {filteredNotes.length === 0 ? (
        <div className="rounded border border-dashed border-[#D4CBB8] bg-[#FBF8F1] p-5 text-center">
          <p className="text-xs font-medium text-[#574F46]">
            {notes.length === 0
              ? 'Bạn chưa tạo ghi chú nào.'
              : 'Không có ghi chú nào khớp bộ lọc.'}
          </p>
          <p className="mt-1 text-[11px] text-[#8A7F72]">
            Bạn có thể gắn ghi chú vào đoạn đánh dấu, ghi chú bên lề từng đoạn, hoặc tạo ghi chú chung cho toàn chương.
          </p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {filteredNotes.map((note) => {
            const isEditing = note.id === activeEditingNoteId;
            return (
              <article
                key={note.id}
                className={`rounded border p-3 transition-colors ${
                  isEditing
                    ? 'border-[#9B1B30] bg-[#FBF8F1]'
                    : 'border-[#DED6C6] bg-[#FBF8F1]'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-[11px] text-[#665E54]">
                      <span className="font-semibold text-[#9B1B30]">
                        {NOTE_CATEGORY_META[note.category].labelVi}
                      </span>
                      <span className="mx-1.5" aria-hidden="true">
                        ·
                      </span>
                      <span>{NOTE_TYPE_LABEL[note.type]}</span>
                      {note.pageNumber && (
                        <>
                          <span className="mx-1.5" aria-hidden="true">
                            ·
                          </span>
                          <span className="font-mono tabular-nums">
                            Trang {note.pageNumber}
                          </span>
                        </>
                      )}
                    </div>
                    <h4 className="mt-0.5 text-sm font-semibold text-[#1E1B18]">
                      {note.title || 'Ghi chú chưa đặt tên'}
                    </h4>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onSelectNote(isEditing ? null : note.id)}
                      className="text-[11px] font-medium text-[#9B1B30] hover:underline cursor-pointer"
                    >
                      {isEditing ? 'Đóng' : 'Sửa'}
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteNote(note.id)}
                      className="text-[#8A7F72] hover:text-[#9B1B30] cursor-pointer"
                      aria-label="Xóa ghi chú"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {note.passageExcerpt && (
                  <button
                    type="button"
                    onClick={() => onJumpToNotePassage(note)}
                    className="mt-2 flex w-full items-center justify-between gap-2 rounded border border-[#E5DEC9] bg-[#F4EFE3] px-2.5 py-1.5 text-left font-editorial-body text-xs italic text-[#4E463E] hover:border-[#9B1B30]/40 cursor-pointer"
                  >
                    <span className="line-clamp-2">"{note.passageExcerpt}"</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#9B1B30]" />
                  </button>
                )}

                <div className="mt-2">
                  {note.content.trim() ? (
                    renderFormattedContent(note.content, (lineIdx) =>
                      handleToggleChecklistLine(note, lineIdx)
                    )
                  ) : (
                    <p className="text-xs italic text-[#8A7F72]">Chưa có nội dung...</p>
                  )}
                </div>

                <div className="mt-2 flex items-center justify-between border-t border-[#ECE5D5] pt-1.5 text-[10.5px] text-[#8A7F72]">
                  <span>
                    Cập nhật: {new Date(note.updatedAt).toLocaleString('vi-VN')}
                  </span>
                  {note.pageNumber && (
                    <button
                      type="button"
                      onClick={() => onJumpToNotePassage(note)}
                      className="inline-flex items-center gap-0.5 font-medium text-[#9B1B30] hover:underline cursor-pointer"
                    >
                      <span>Mở trang {note.pageNumber}</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
