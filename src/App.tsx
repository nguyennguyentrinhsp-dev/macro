import { useCallback, useEffect, useRef, useState } from 'react';
import { CHAPTER_1_PAGES, TOTAL_DIGITAL_PAGES, getPageByNumber, getSectionById } from './data/chapter1';
import { useStudyStore } from './hooks/useStudyStore';
import { TopBar, type DrawerTab } from './components/TopBar';
import { FlipbookReader } from './components/FlipbookReader';
import { StudyDrawer } from './components/StudyDrawer';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import type { AiPassageContext } from './components/drawer/AiAssistantPanel';
import type { PendingSelection } from './components/SelectionToolbar';
import type { ContentBlock, FlipPage, HighlightColorKey, TextHighlight } from './types/book';

export default function App() {
  const {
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
  } = useStudyStore();

  const [currentPage, setCurrentPage] = useState<number>(() => {
    const saved = state.progress.lastOpenedPage;
    if (saved >= 1 && saved <= TOTAL_DIGITAL_PAGES) return saved;
    return 1;
  });
  const [activeTab, setActiveTab] = useState<DrawerTab | null>(null);
  const [activeEditingNoteId, setActiveEditingNoteId] = useState<string | null>(null);
  const [focusedTermId, setFocusedTermId] = useState<string | null>(null);
  const [aiContext, setAiContext] = useState<AiPassageContext | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [flashedBlockId, setFlashedBlockId] = useState<string | null>(null);

  const flashTimerRef = useRef<number | null>(null);

  // Sync visited pages whenever currentPage changes
  useEffect(() => {
    const isDesktop = typeof window !== 'undefined' && window.innerWidth >= 1024;
    if (isDesktop) {
      const leftNum = currentPage % 2 === 1 ? currentPage : currentPage - 1;
      const pagesToMark = [leftNum];
      if (leftNum + 1 <= TOTAL_DIGITAL_PAGES) {
        pagesToMark.push(leftNum + 1);
      }
      markPagesVisited(pagesToMark, currentPage);
    } else {
      markPagesVisited([currentPage], currentPage);
    }
  }, [currentPage, markPagesVisited]);

  // Global Ctrl+K / Cmd+K shortcut for search
  useEffect(() => {
    const handleGlobalKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, []);

  const triggerBlockFlash = useCallback((blockId: string) => {
    if (flashTimerRef.current) {
      window.clearTimeout(flashTimerRef.current);
    }
    setFlashedBlockId(blockId);
    window.setTimeout(() => {
      const el = document.getElementById(`block-${blockId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 260);
    flashTimerRef.current = window.setTimeout(() => {
      setFlashedBlockId(null);
    }, 2500);
  }, []);

  const handleJumpToPage = useCallback(
    (page: number, blockId?: string) => {
      const clamped = Math.min(Math.max(1, page), TOTAL_DIGITAL_PAGES);
      setCurrentPage(clamped);
      if (blockId) {
        triggerBlockFlash(blockId);
      }
      if (typeof window !== 'undefined' && window.innerWidth < 1024) {
        setActiveTab(null);
      }
    },
    [triggerBlockFlash]
  );

  const handleToggleTopTab = (tab: DrawerTab) => {
    setActiveTab((prev) => (prev === tab ? null : tab));
  };

  const handleToggleBookmark = (page: FlipPage) => {
    const sec = getSectionById(page.sectionId);
    toggleBookmark({
      pageNumber: page.digitalPage,
      sectionId: page.sectionId,
      sectionTitleVi: sec?.titleVi || 'Chương 1: Mười Nguyên lý Kinh tế học',
      originalPageRange: page.originalPageRange,
    });
  };

  const handleAddHighlight = (sel: PendingSelection, color: HighlightColorKey): TextHighlight => {
    return addHighlight({
      sectionId: sel.sectionId,
      pageNumber: sel.pageNumber,
      blockId: sel.blockId,
      startOffset: sel.startOffset,
      endOffset: sel.endOffset,
      selectedText: sel.selectedText,
      colorKey: color,
    });
  };

  const handleAttachNoteToHighlight = (highlight: TextHighlight) => {
    const existing = state.notes.find((n) => n.highlightId === highlight.id);
    if (existing) {
      setActiveEditingNoteId(existing.id);
      setActiveTab('notes');
      return;
    }

    const defaultCategory =
      highlight.colorKey === 'blue'
        ? 'definition'
        : highlight.colorKey === 'pink'
        ? 'question'
        : highlight.colorKey === 'green'
        ? 'example'
        : 'important';

    const created = addNote({
      type: 'highlight',
      highlightId: highlight.id,
      blockId: highlight.blockId,
      pageNumber: highlight.pageNumber,
      sectionId: highlight.sectionId,
      passageExcerpt: highlight.selectedText,
      category: defaultCategory,
      title: '',
      content: '',
    });
    setActiveEditingNoteId(created.id);
    setActiveTab('notes');
  };

  const handleAddHighlightAndNote = (sel: PendingSelection, color: HighlightColorKey) => {
    const hl = handleAddHighlight(sel, color);
    handleAttachNoteToHighlight(hl);
  };

  const handleCreateMarginNote = (
    block: ContentBlock,
    pageNumber: number,
    customExcerpt?: string
  ) => {
    const excerptSource = customExcerpt || block.viText || block.titleVi || '';
    const excerpt =
      excerptSource.length > 220 ? `${excerptSource.slice(0, 220)}...` : excerptSource;

    const created = addNote({
      type: 'margin',
      blockId: block.blockId,
      pageNumber,
      sectionId: block.sectionId,
      passageExcerpt: excerpt,
      category: block.type === 'definition' ? 'definition' : 'interpretation',
      title: block.titleVi || '',
      content: '',
    });
    setActiveEditingNoteId(created.id);
    setActiveTab('notes');
  };

  const handleCreateGeneralNote = () => {
    const pageObj = getPageByNumber(currentPage) || CHAPTER_1_PAGES[0];
    const created = addNote({
      type: 'general',
      pageNumber: currentPage,
      sectionId: pageObj.sectionId,
      category: 'important',
      title: '',
      content: '',
    });
    setActiveEditingNoteId(created.id);
    setActiveTab('notes');
  };

  const handleOpenTerm = (termId: string) => {
    setFocusedTermId(termId);
    setActiveTab('terminology');
  };

  const handleAskAiPassage = (payload: AiPassageContext) => {
    setAiContext(payload);
    setActiveTab('ai');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#EDE8DC] text-[#1E1B18]">
      <TopBar
        activeTab={activeTab}
        onSelectTab={handleToggleTopTab}
        onOpenSearch={() => setIsSearchOpen(true)}
        highlightCount={state.highlights.length}
        noteCount={state.notes.length}
      />

      <div className="flex flex-1 min-h-0">
        <div className="flex-1 min-w-0">
          <FlipbookReader
            currentPage={currentPage}
            visitedPages={state.progress.visitedPages}
            highlights={state.highlights}
            notes={state.notes}
            bookmarks={state.bookmarks}
            palette={state.colorPalette}
            showInlineEnglishOnDefs={state.showInlineEnglishOnDefs}
            flashedBlockId={flashedBlockId}
            onNavigatePage={(p) => setCurrentPage(p)}
            onToggleBookmark={handleToggleBookmark}
            onToggleInlineEnglish={setShowInlineEnglishOnDefs}
            onAddHighlight={handleAddHighlight}
            onAddHighlightAndNote={handleAddHighlightAndNote}
            onChangeHighlightColor={updateHighlightColor}
            onRemoveHighlight={removeHighlight}
            onAttachNoteToHighlight={handleAttachNoteToHighlight}
            onCreateMarginNote={handleCreateMarginNote}
            onAskAiPassage={handleAskAiPassage}
            onOpenTerm={handleOpenTerm}
          />
        </div>

        <StudyDrawer
          activeTab={activeTab}
          onSelectTab={(t) => setActiveTab(t)}
          onClose={() => setActiveTab(null)}
          currentPage={currentPage}
          progress={state.progress}
          highlights={state.highlights}
          notes={state.notes}
          bookmarks={state.bookmarks}
          palette={state.colorPalette}
          saveStatus={saveStatus}
          activeEditingNoteId={activeEditingNoteId}
          focusedTermId={focusedTermId}
          aiContext={aiContext}
          onJumpToPage={handleJumpToPage}
          onChangeSectionStatus={setSectionStatus}
          onExportJson={exportStudyJson}
          onImportJson={importStudyJson}
          onChangeHighlightColor={updateHighlightColor}
          onUpdateColorConfig={updateColorConfig}
          onAttachNoteToHighlight={handleAttachNoteToHighlight}
          onRemoveHighlight={removeHighlight}
          onSelectNote={setActiveEditingNoteId}
          onCreateGeneralNote={handleCreateGeneralNote}
          onUpdateNote={updateNote}
          onDeleteNote={deleteNote}
          onExportMarkdown={exportNotesMarkdown}
          onRemoveBookmark={removeBookmark}
          onOpenTerm={handleOpenTerm}
          onAskAiPassage={handleAskAiPassage}
          onClearAiContext={() => setAiContext(null)}
          onSaveAiAsNote={(input) => {
            addNote(input);
          }}
        />
      </div>

      <GlobalSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        highlights={state.highlights}
        notes={state.notes}
        onJumpToPage={handleJumpToPage}
        onOpenTerm={handleOpenTerm}
        onOpenNote={(noteId) => {
          setActiveEditingNoteId(noteId);
          setActiveTab('notes');
        }}
      />
    </div>
  );
}
