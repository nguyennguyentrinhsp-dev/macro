import { useCallback, useEffect, useRef, useState } from 'react';
import { CHAPTER_1_META, CHAPTER_1_SECTIONS, TOTAL_DIGITAL_PAGES } from '../data/chapter1';
import type {
  BookmarkEntry,
  HighlightColorConfig,
  HighlightColorKey,
  NoteCategory,
  NoteType,
  SectionProgressStatus,
  StudyNote,
  StudyState,
  TextHighlight,
} from '../types/book';

const STORAGE_KEY = 'mankiw_vn_flipbook_ch1_v1';

export const DEFAULT_HIGHLIGHT_PALETTE: Record<HighlightColorKey, HighlightColorConfig> = {
  yellow: {
    key: 'yellow',
    labelVi: 'Khái niệm quan trọng',
    purposeVi: 'Khái niệm & ý chính cốt lõi',
    bgHex: '#FDE68A',
    borderHex: '#D97706',
  },
  blue: {
    key: 'blue',
    labelVi: 'Định nghĩa',
    purposeVi: 'Định nghĩa học thuật chuẩn',
    bgHex: '#BFDBFE',
    borderHex: '#2563EB',
  },
  green: {
    key: 'green',
    labelVi: 'Ví dụ & Ứng dụng',
    purposeVi: 'Ví dụ thực tiễn & tình huống',
    bgHex: '#BBF7D0',
    borderHex: '#15803D',
  },
  pink: {
    key: 'pink',
    labelVi: 'Câu hỏi / Chưa rõ',
    purposeVi: 'Điểm cần tra cứu thêm',
    bgHex: '#FBCFE8',
    borderHex: '#BE185D',
  },
  purple: {
    key: 'purple',
    labelVi: 'Lập luận chính',
    purposeVi: 'Chuỗi suy luận kinh tế học',
    bgHex: '#DDD6FE',
    borderHex: '#6D28D9',
  },
};

export const NOTE_CATEGORY_META: Record<
  NoteCategory,
  { labelVi: string; shortVi: string }
> = {
  important: { labelVi: 'Quan trọng', shortVi: 'Quan trọng' },
  question: { labelVi: 'Câu hỏi', shortVi: 'Câu hỏi' },
  definition: { labelVi: 'Định nghĩa', shortVi: 'Định nghĩa' },
  interpretation: { labelVi: 'Diễn giải cá nhân', shortVi: 'Diễn giải' },
  example: { labelVi: 'Ví dụ', shortVi: 'Ví dụ' },
  revision: { labelVi: 'Ôn tập', shortVi: 'Ôn tập' },
  further_research: { labelVi: 'Nghiên cứu thêm', shortVi: 'Nghiên cứu' },
};

function createInitialState(): StudyState {
  const sectionStatuses: Record<string, SectionProgressStatus> = {};
  for (const sec of CHAPTER_1_SECTIONS) {
    sectionStatuses[sec.id] = sec.id === 'intro' ? 'reading' : 'not_started';
  }

  return {
    highlights: [],
    notes: [],
    bookmarks: [],
    progress: {
      chapterId: CHAPTER_1_META.id,
      visitedPages: [1],
      lastOpenedPage: 1,
      totalReadingSeconds: 0,
      sectionStatuses,
      updatedAt: new Date().toISOString(),
    },
    colorPalette: DEFAULT_HIGHLIGHT_PALETTE,
    showInlineEnglishOnDefs: false,
  };
}

function loadStateFromStorage(): StudyState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw) as Partial<StudyState>;
    const base = createInitialState();
    return {
      highlights: Array.isArray(parsed.highlights) ? parsed.highlights : [],
      notes: Array.isArray(parsed.notes) ? parsed.notes : [],
      bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
      progress: parsed.progress
        ? {
            ...base.progress,
            ...parsed.progress,
            sectionStatuses: {
              ...base.progress.sectionStatuses,
              ...(parsed.progress.sectionStatuses || {}),
            },
          }
        : base.progress,
      colorPalette: parsed.colorPalette
        ? { ...DEFAULT_HIGHLIGHT_PALETTE, ...parsed.colorPalette }
        : DEFAULT_HIGHLIGHT_PALETTE,
      showInlineEnglishOnDefs: Boolean(parsed.showInlineEnglishOnDefs),
    };
  } catch {
    return createInitialState();
  }
}

export type SaveStatus = 'idle' | 'saving' | 'saved';

export function useStudyStore() {
  const [state, setState] = useState<StudyState>(loadStateFromStorage);
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('saved');
  const saveTimeoutRef = useRef<number | null>(null);

  const persistState = useCallback((nextState: StudyState) => {
    setSaveStatus('saving');
    if (saveTimeoutRef.current) {
      window.clearTimeout(saveTimeoutRef.current);
    }
    saveTimeoutRef.current = window.setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
        setSaveStatus('saved');
      } catch (err) {
        console.error('Failed to persist study state:', err);
      }
    }, 280);
  }, []);

  const updateState = useCallback(
    (updater: (prev: StudyState) => StudyState) => {
      setState((prev) => {
        const next = updater(prev);
        persistState(next);
        return next;
      });
    },
    [persistState]
  );

  // Track active reading time (1 tick every 5s when tab is visible)
  useEffect(() => {
    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        setState((prev) => {
          const next: StudyState = {
            ...prev,
            progress: {
              ...prev.progress,
              totalReadingSeconds: prev.progress.totalReadingSeconds + 5,
              updatedAt: new Date().toISOString(),
            },
          };
          try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
          } catch {
            // ignore quota errors on timer tick
          }
          return next;
        });
      }
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  const markPagesVisited = useCallback(
    (pages: number[], lastOpenedPage: number) => {
      updateState((prev) => {
        const visitedSet = new Set(prev.progress.visitedPages);
        for (const p of pages) {
          if (p >= 1 && p <= TOTAL_DIGITAL_PAGES) {
            visitedSet.add(p);
          }
        }
        return {
          ...prev,
          progress: {
            ...prev.progress,
            visitedPages: Array.from(visitedSet).sort((a, b) => a - b),
            lastOpenedPage,
            updatedAt: new Date().toISOString(),
          },
        };
      });
    },
    [updateState]
  );

  const setSectionStatus = useCallback(
    (sectionId: string, status: SectionProgressStatus) => {
      updateState((prev) => ({
        ...prev,
        progress: {
          ...prev.progress,
          sectionStatuses: {
            ...prev.progress.sectionStatuses,
            [sectionId]: status,
          },
          updatedAt: new Date().toISOString(),
        },
      }));
    },
    [updateState]
  );

  const addHighlight = useCallback(
    (input: {
      sectionId: string;
      pageNumber: number;
      blockId: string;
      startOffset: number;
      endOffset: number;
      selectedText: string;
      colorKey: HighlightColorKey;
    }): TextHighlight => {
      const highlight: TextHighlight = {
        id: `hl-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        chapterId: CHAPTER_1_META.id,
        sectionId: input.sectionId,
        pageNumber: input.pageNumber,
        blockId: input.blockId,
        startOffset: input.startOffset,
        endOffset: input.endOffset,
        selectedText: input.selectedText,
        colorKey: input.colorKey,
        createdAt: new Date().toISOString(),
      };
      updateState((prev) => ({
        ...prev,
        highlights: [highlight, ...prev.highlights],
      }));
      return highlight;
    },
    [updateState]
  );

  const updateHighlightColor = useCallback(
    (highlightId: string, colorKey: HighlightColorKey) => {
      updateState((prev) => ({
        ...prev,
        highlights: prev.highlights.map((h) =>
          h.id === highlightId ? { ...h, colorKey } : h
        ),
      }));
    },
    [updateState]
  );

  const removeHighlight = useCallback(
    (highlightId: string) => {
      updateState((prev) => ({
        ...prev,
        highlights: prev.highlights.filter((h) => h.id !== highlightId),
      }));
    },
    [updateState]
  );

  const updateColorConfig = useCallback(
    (key: HighlightColorKey, updates: Partial<HighlightColorConfig>) => {
      updateState((prev) => ({
        ...prev,
        colorPalette: {
          ...prev.colorPalette,
          [key]: { ...prev.colorPalette[key], ...updates },
        },
      }));
    },
    [updateState]
  );

  const addNote = useCallback(
    (input: {
      type: NoteType;
      highlightId?: string;
      blockId?: string;
      pageNumber?: number;
      sectionId?: string;
      passageExcerpt?: string;
      category: NoteCategory;
      title: string;
      content: string;
    }): StudyNote => {
      const now = new Date().toISOString();
      const note: StudyNote = {
        id: `note-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        chapterId: CHAPTER_1_META.id,
        type: input.type,
        highlightId: input.highlightId,
        blockId: input.blockId,
        pageNumber: input.pageNumber,
        sectionId: input.sectionId,
        passageExcerpt: input.passageExcerpt,
        category: input.category,
        title: input.title,
        content: input.content,
        createdAt: now,
        updatedAt: now,
      };
      updateState((prev) => ({
        ...prev,
        notes: [note, ...prev.notes],
      }));
      return note;
    },
    [updateState]
  );

  const updateNote = useCallback(
    (
      noteId: string,
      updates: Partial<Pick<StudyNote, 'title' | 'content' | 'category'>>
    ) => {
      updateState((prev) => ({
        ...prev,
        notes: prev.notes.map((n) =>
          n.id === noteId
            ? { ...n, ...updates, updatedAt: new Date().toISOString() }
            : n
        ),
      }));
    },
    [updateState]
  );

  const deleteNote = useCallback(
    (noteId: string) => {
      updateState((prev) => ({
        ...prev,
        notes: prev.notes.filter((n) => n.id !== noteId),
      }));
    },
    [updateState]
  );

  const toggleBookmark = useCallback(
    (input: {
      pageNumber: number;
      sectionId: string;
      sectionTitleVi: string;
      originalPageRange: string;
      note?: string;
    }) => {
      updateState((prev) => {
        const existing = prev.bookmarks.find(
          (b) => b.pageNumber === input.pageNumber
        );
        if (existing) {
          return {
            ...prev,
            bookmarks: prev.bookmarks.filter((b) => b.id !== existing.id),
          };
        }
        const entry: BookmarkEntry = {
          id: `bm-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          chapterId: CHAPTER_1_META.id,
          pageNumber: input.pageNumber,
          sectionId: input.sectionId,
          sectionTitleVi: input.sectionTitleVi,
          originalPageRange: input.originalPageRange,
          note: input.note,
          createdAt: new Date().toISOString(),
        };
        return {
          ...prev,
          bookmarks: [...prev.bookmarks, entry].sort(
            (a, b) => a.pageNumber - b.pageNumber
          ),
        };
      });
    },
    [updateState]
  );

  const removeBookmark = useCallback(
    (bookmarkId: string) => {
      updateState((prev) => ({
        ...prev,
        bookmarks: prev.bookmarks.filter((b) => b.id !== bookmarkId),
      }));
    },
    [updateState]
  );

  const setShowInlineEnglishOnDefs = useCallback(
    (value: boolean) => {
      updateState((prev) => ({
        ...prev,
        showInlineEnglishOnDefs: value,
      }));
    },
    [updateState]
  );

  const exportStudyJson = useCallback(() => {
    const payload = {
      exportedAt: new Date().toISOString(),
      book: CHAPTER_1_META.sourceBook,
      chapter: CHAPTER_1_META.titleVi,
      data: state,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `chuong-1-kinh-te-hoc-ghi-chu-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [state]);

  const exportNotesMarkdown = useCallback(() => {
    const lines: string[] = [
      `# Sổ tay học tập — ${CHAPTER_1_META.titleVi}`,
      `Giáo trình: ${CHAPTER_1_META.sourceBook} (${CHAPTER_1_META.author})`,
      `Ngày xuất: ${new Date().toLocaleDateString('vi-VN')}`,
      '',
      `## 1. Ghi chú cá nhân (${state.notes.length})`,
      '',
    ];

    for (const note of state.notes) {
      const cat = NOTE_CATEGORY_META[note.category]?.labelVi || note.category;
      lines.push(`### ${note.title || 'Ghi chú không tiêu đề'}`);
      lines.push(
        `- Phân loại: ${cat}${note.pageNumber ? ` · Trang ${note.pageNumber}` : ''}`
      );
      if (note.passageExcerpt) {
        lines.push(`> "${note.passageExcerpt}"`);
      }
      lines.push('');
      lines.push(note.content);
      lines.push('');
    }

    lines.push(`## 2. Đoạn đánh dấu (${state.highlights.length})`);
    lines.push('');
    for (const hl of state.highlights) {
      const colorLabel = state.colorPalette[hl.colorKey]?.labelVi || hl.colorKey;
      lines.push(`- **[${colorLabel} · Trang ${hl.pageNumber}]** "${hl.selectedText}"`);
    }

    const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `so-tay-chuong-1-${new Date().toISOString().slice(0, 10)}.md`;
    a.click();
    URL.revokeObjectURL(url);
  }, [state]);

  const importStudyJson = useCallback(
    async (file: File): Promise<{ ok: boolean; message: string }> => {
      try {
        const text = await file.text();
        const parsed = JSON.parse(text);
        const imported: Partial<StudyState> = parsed.data ? parsed.data : parsed;
        if (!imported || (!Array.isArray(imported.highlights) && !Array.isArray(imported.notes))) {
          return { ok: false, message: 'Tệp JSON không đúng định dạng dữ liệu học tập.' };
        }
        const base = createInitialState();
        const merged: StudyState = {
          highlights: Array.isArray(imported.highlights) ? imported.highlights : [],
          notes: Array.isArray(imported.notes) ? imported.notes : [],
          bookmarks: Array.isArray(imported.bookmarks) ? imported.bookmarks : [],
          progress: imported.progress
            ? { ...base.progress, ...imported.progress }
            : base.progress,
          colorPalette: imported.colorPalette
            ? { ...DEFAULT_HIGHLIGHT_PALETTE, ...imported.colorPalette }
            : DEFAULT_HIGHLIGHT_PALETTE,
          showInlineEnglishOnDefs: Boolean(imported.showInlineEnglishOnDefs),
        };
        setState(merged);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
        setSaveStatus('saved');
        return { ok: true, message: 'Đã khôi phục toàn bộ đánh dấu và ghi chú thành công.' };
      } catch {
        return { ok: false, message: 'Không thể đọc tệp JSON. Vui lòng kiểm tra lại.' };
      }
    },
    []
  );

  return {
    state,
    saveStatus,
    markPagesVisited,
    setSectionStatus,
    addHighlight,
    updateHighlightColor,
    removeHighlight,
    updateColorConfig,
    addNote,
    updateNote,
    deleteNote,
    toggleBookmark,
    removeBookmark,
    setShowInlineEnglishOnDefs,
    exportStudyJson,
    exportNotesMarkdown,
    importStudyJson,
  };
}
