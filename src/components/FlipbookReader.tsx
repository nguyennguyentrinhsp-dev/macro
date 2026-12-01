import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Columns2,
  FileText,
  Languages,
  Maximize2,
  Minimize2,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { CHAPTER_1_PAGES, TOTAL_DIGITAL_PAGES, getSectionById } from '../data/chapter1';
import type {
  BookmarkEntry,
  ContentBlock,
  FlipPage,
  HighlightColorConfig,
  HighlightColorKey,
  StudyNote,
  TextHighlight,
} from '../types/book';
import { BookBlockRenderer } from './BookBlockRenderer';
import { SelectionToolbar, type PendingSelection } from './SelectionToolbar';
import { HighlightPopover } from './HighlightPopover';

interface FlipbookReaderProps {
  currentPage: number;
  visitedPages: number[];
  highlights: TextHighlight[];
  notes: StudyNote[];
  bookmarks: BookmarkEntry[];
  palette: Record<HighlightColorKey, HighlightColorConfig>;
  showInlineEnglishOnDefs: boolean;
  flashedBlockId: string | null;
  onNavigatePage: (page: number) => void;
  onToggleBookmark: (page: FlipPage) => void;
  onToggleInlineEnglish: (val: boolean) => void;
  onAddHighlight: (sel: PendingSelection, color: HighlightColorKey) => TextHighlight;
  onAddHighlightAndNote: (sel: PendingSelection, color: HighlightColorKey) => void;
  onChangeHighlightColor: (highlightId: string, color: HighlightColorKey) => void;
  onRemoveHighlight: (highlightId: string) => void;
  onAttachNoteToHighlight: (highlight: TextHighlight) => void;
  onCreateMarginNote: (block: ContentBlock, pageNumber: number, customExcerpt?: string) => void;
  onAskAiPassage: (payload: {
    text: string;
    blockId?: string;
    sectionId: string;
    pageNumber: number;
    originalPageRef?: string;
    englishOriginal?: string;
  }) => void;
  onOpenTerm: (termId: string) => void;
}

/**
 * Computes exact character offsets inside a [data-block-text="true"] container
 * regardless of nested <mark> elements.
 */
function getSelectionOffsetsWithinElement(
  container: HTMLElement,
  range: Range
): { startOffset: number; endOffset: number; selectedText: string } | null {
  if (!container.contains(range.startContainer) || !container.contains(range.endContainer)) {
    return null;
  }

  const preStart = document.createRange();
  preStart.selectNodeContents(container);
  preStart.setEnd(range.startContainer, range.startOffset);
  const startOffset = preStart.toString().length;

  const preEnd = document.createRange();
  preEnd.selectNodeContents(container);
  preEnd.setEnd(range.endContainer, range.endOffset);
  const endOffset = preEnd.toString().length;

  const selectedText = range.toString().trim();
  if (!selectedText || endOffset <= startOffset) {
    return null;
  }

  return { startOffset, endOffset, selectedText };
}

export const FlipbookReader: React.FC<FlipbookReaderProps> = ({
  currentPage,
  visitedPages,
  highlights,
  notes,
  bookmarks,
  palette,
  showInlineEnglishOnDefs,
  flashedBlockId,
  onNavigatePage,
  onToggleBookmark,
  onToggleInlineEnglish,
  onAddHighlight,
  onAddHighlightAndNote,
  onChangeHighlightColor,
  onRemoveHighlight,
  onAttachNoteToHighlight,
  onCreateMarginNote,
  onAskAiPassage,
  onOpenTerm,
}) => {
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 1024 : false
  );
  const [preferSinglePage, setPreferSinglePage] = useState(false);
  const [zoom, setZoom] = useState(100);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [pageInput, setPageInput] = useState(String(currentPage));
  const [direction, setDirection] = useState<1 | -1>(1);
  const [pendingSelection, setPendingSelection] = useState<PendingSelection | null>(null);
  const [activeHighlightPopover, setActiveHighlightPopover] = useState<{
    highlight: TextHighlight;
    position: { x: number; y: number };
  } | null>(null);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const prevPageRef = useRef(currentPage);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 1024);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    setPageInput(String(currentPage));
    if (currentPage !== prevPageRef.current) {
      setDirection(currentPage >= prevPageRef.current ? 1 : -1);
      prevPageRef.current = currentPage;
    }
    setPendingSelection(null);
    setActiveHighlightPopover(null);
  }, [currentPage]);

  const isTwoPageSpread = !isMobile && !preferSinglePage;

  const { leftPage, rightPage } = useMemo(() => {
    if (!isTwoPageSpread) {
      const single = CHAPTER_1_PAGES.find((p) => p.digitalPage === currentPage) || CHAPTER_1_PAGES[0];
      return { leftPage: single, rightPage: null as FlipPage | null };
    }
    const leftNum = currentPage % 2 === 1 ? currentPage : currentPage - 1;
    const left = CHAPTER_1_PAGES.find((p) => p.digitalPage === leftNum) || CHAPTER_1_PAGES[0];
    const right = CHAPTER_1_PAGES.find((p) => p.digitalPage === leftNum + 1) || null;
    return { leftPage: left, rightPage: right };
  }, [currentPage, isTwoPageSpread]);

  const goPrev = useCallback(() => {
    const target = isTwoPageSpread
      ? Math.max(1, leftPage.digitalPage - 2)
      : Math.max(1, currentPage - 1);
    if (target !== currentPage) {
      onNavigatePage(target);
    }
  }, [currentPage, isTwoPageSpread, leftPage.digitalPage, onNavigatePage]);

  const goNext = useCallback(() => {
    const target = isTwoPageSpread
      ? Math.min(TOTAL_DIGITAL_PAGES, leftPage.digitalPage + 2)
      : Math.min(TOTAL_DIGITAL_PAGES, currentPage + 1);
    if (target !== currentPage && (!isTwoPageSpread || leftPage.digitalPage + 2 <= TOTAL_DIGITAL_PAGES)) {
      onNavigatePage(target);
    }
  }, [currentPage, isTwoPageSpread, leftPage.digitalPage, onNavigatePage]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goPrev, goNext]);

  // Dismiss popovers on outside click
  useEffect(() => {
    const handleDocMouseDown = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-floating-toolbar="true"]')) {
        return;
      }
      if (!target?.closest('mark[data-highlight-id]')) {
        setActiveHighlightPopover(null);
      }
    };
    document.addEventListener('mousedown', handleDocMouseDown);
    return () => document.removeEventListener('mousedown', handleDocMouseDown);
  }, []);

  const handleToggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement && stageRef.current) {
        await stageRef.current.requestFullscreen();
        setIsFullscreen(true);
      } else if (document.fullscreenElement) {
        await document.exitFullscreen();
        setIsFullscreen(false);
      }
    } catch {
      setIsFullscreen((v) => !v);
    }
  };

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const handleTextSelection = (page: FlipPage) => {
    const sel = window.getSelection();
    if (!sel || sel.isCollapsed || sel.rangeCount === 0) {
      setPendingSelection(null);
      return;
    }

    const range = sel.getRangeAt(0);
    const commonEl =
      range.commonAncestorContainer.nodeType === Node.ELEMENT_NODE
        ? (range.commonAncestorContainer as HTMLElement)
        : range.commonAncestorContainer.parentElement;

    const blockTextEl = commonEl?.closest('[data-block-text="true"]') as HTMLElement | null;
    if (!blockTextEl) {
      setPendingSelection(null);
      return;
    }

    const blockId = blockTextEl.getAttribute('data-block-id');
    if (!blockId) {
      setPendingSelection(null);
      return;
    }

    const offsets = getSelectionOffsetsWithinElement(blockTextEl, range);
    if (!offsets || offsets.selectedText.length < 2) {
      setPendingSelection(null);
      return;
    }

    const rect = range.getBoundingClientRect();
    const block = page.blocks.find((b) => b.blockId === blockId);

    setActiveHighlightPopover(null);
    setPendingSelection({
      blockId,
      sectionId: block?.sectionId || page.sectionId,
      pageNumber: page.digitalPage,
      startOffset: offsets.startOffset,
      endOffset: offsets.endOffset,
      selectedText: offsets.selectedText,
      rect: {
        x: rect.left + rect.width / 2,
        y: rect.top,
      },
    });
  };

  const handlePageJumpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseInt(pageInput, 10);
    if (!Number.isNaN(num)) {
      const clamped = Math.min(Math.max(1, num), TOTAL_DIGITAL_PAGES);
      onNavigatePage(clamped);
    } else {
      setPageInput(String(currentPage));
    }
  };

  const progressPct = Math.round((visitedPages.length / TOTAL_DIGITAL_PAGES) * 100);
  const leftBookmarked = bookmarks.some((b) => b.pageNumber === leftPage.digitalPage);
  const rightBookmarked = rightPage
    ? bookmarks.some((b) => b.pageNumber === rightPage.digitalPage)
    : false;
  const activeSection = getSectionById(leftPage.sectionId);

  const canGoPrev = leftPage.digitalPage > 1;
  const canGoNext = isTwoPageSpread
    ? leftPage.digitalPage + 2 <= TOTAL_DIGITAL_PAGES
    : currentPage < TOTAL_DIGITAL_PAGES;

  const renderPageColumn = (page: FlipPage, side: 'left' | 'right' | 'single') => {
    const isBookmarked = bookmarks.some((b) => b.pageNumber === page.digitalPage);
    return (
      <article
        onMouseUp={() => handleTextSelection(page)}
        onTouchEnd={() => handleTextSelection(page)}
        className={`relative flex flex-col justify-between bg-[#FBF8F1] px-6 py-6 sm:px-9 sm:py-7 ${
          side === 'left'
            ? 'page-gutter-left lg:border-r lg:border-[#DFD8C8]'
            : side === 'right'
            ? 'page-gutter-right'
            : ''
        }`}
      >
        {/* Running book header */}
        <div>
          <div className="mb-4 flex items-center justify-between gap-2 border-b border-[#E5DEC9] pb-2 text-[10.5px] font-medium tracking-[0.14em] text-[#7A7064]">
            <span className="truncate">
              {side === 'left' ? page.runningHeaderLeft : page.runningHeaderRight}
            </span>
            <div className="flex items-center gap-2 shrink-0">
              <span className="font-mono tabular-nums text-[#8A7F72]">
                {page.originalPageRange}
              </span>
              <button
                type="button"
                onClick={() => onToggleBookmark(page)}
                title={isBookmarked ? 'Bỏ đánh dấu trang này' : 'Đánh dấu trang này'}
                aria-label={`Đánh dấu trang ${page.digitalPage}`}
                className={`rounded p-0.5 transition-colors cursor-pointer ${
                  isBookmarked
                    ? 'text-[#9B1B30]'
                    : 'text-[#A09688] hover:text-[#9B1B30]'
                }`}
              >
                <Bookmark
                  className="h-3.5 w-3.5"
                  fill={isBookmarked ? 'currentColor' : 'none'}
                />
              </button>
            </div>
          </div>

          {/* Page content blocks */}
          <div
            style={{
              fontSize: `${zoom}%`,
            }}
          >
            {page.blocks.map((block) => (
              <BookBlockRenderer
                key={block.blockId}
                block={block}
                pageNumber={page.digitalPage}
                highlights={highlights}
                notes={notes}
                palette={palette}
                showInlineEnglishOnDefs={showInlineEnglishOnDefs}
                flashedBlockId={flashedBlockId}
                onHighlightClick={(hl, rect) => {
                  setPendingSelection(null);
                  setActiveHighlightPopover({
                    highlight: hl,
                    position: { x: rect.left + rect.width / 2, y: rect.top },
                  });
                }}
                onCreateMarginNote={onCreateMarginNote}
                onOpenTerm={onOpenTerm}
              />
            ))}
          </div>
        </div>

        {/* Bottom page folio */}
        <footer className="mt-6 flex items-center justify-between border-t border-[#E5DEC9] pt-2.5 text-[11px] text-[#7A7064]">
          <span className="truncate">
            {getSectionById(page.sectionId)?.titleVi || 'Chương 1'}
          </span>
          <span className="font-mono font-medium tabular-nums text-[#1E1B18] shrink-0">
            Trang {page.digitalPage} / {TOTAL_DIGITAL_PAGES}
          </span>
        </footer>
      </article>
    );
  };

  return (
    <div
      ref={stageRef}
      className={`flex flex-col ${
        isFullscreen ? 'min-h-screen bg-[#EDE8DC] overflow-y-auto' : ''
      }`}
    >
      {/* Reading Desk Control Strip */}
      <div className="border-b border-[#DED6C6] bg-[#F4EFE3]">
        <div className="mx-auto flex max-w-[1380px] flex-wrap items-center justify-between gap-3 px-4 py-2 sm:px-6 lg:px-8">
          {/* Left: Current section context & progress */}
          <div className="flex items-center gap-3 min-w-0">
            <span className="text-xs font-medium text-[#574F46] truncate max-w-[240px] sm:max-w-[340px]">
              {activeSection?.titleVi || 'Chương 1: Mười Nguyên lý Kinh tế học'}
            </span>
            <span className="text-[#C7BFA9]" aria-hidden="true">
              ·
            </span>
            <span className="font-mono text-xs tabular-nums text-[#665E54] whitespace-nowrap">
              Đã đọc {progressPct}% ({visitedPages.length}/{TOTAL_DIGITAL_PAGES} tr.)
            </span>
          </div>

          {/* Right: Reading controls */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => onToggleInlineEnglish(!showInlineEnglishOnDefs)}
              className={`inline-flex items-center gap-1.5 rounded border px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                showInlineEnglishOnDefs
                  ? 'border-[#9B1B30] bg-[#9B1B30]/10 text-[#9B1B30]'
                  : 'border-[#D4CBB8] bg-[#FBF8F1] text-[#4E463E] hover:bg-[#EFE9DA]'
              }`}
              title="Hiện song ngữ Anh–Việt cho các định nghĩa thuật ngữ"
            >
              <Languages className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Định nghĩa EN</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleBookmark(leftPage)}
              className={`inline-flex items-center gap-1 rounded border px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                leftBookmarked || rightBookmarked
                  ? 'border-[#9B1B30] bg-[#9B1B30]/10 text-[#9B1B30]'
                  : 'border-[#D4CBB8] bg-[#FBF8F1] text-[#4E463E] hover:bg-[#EFE9DA]'
              }`}
              title="Đánh dấu trang đang đọc"
            >
              <Bookmark
                className="h-3.5 w-3.5"
                fill={leftBookmarked || rightBookmarked ? 'currentColor' : 'none'}
              />
              <span className="hidden md:inline">Dấu trang</span>
            </button>

            <div className="hidden sm:flex items-center rounded border border-[#D4CBB8] bg-[#FBF8F1]">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(85, z - 5))}
                className="px-2 py-1 text-[#4E463E] hover:bg-[#EFE9DA] cursor-pointer"
                aria-label="Thu nhỏ chữ"
                title="Thu nhỏ chữ"
              >
                <ZoomOut className="h-3.5 w-3.5" />
              </button>
              <span className="font-mono px-1.5 text-[11px] tabular-nums text-[#4E463E]">
                {zoom}%
              </span>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(130, z + 5))}
                className="px-2 py-1 text-[#4E463E] hover:bg-[#EFE9DA] cursor-pointer"
                aria-label="Phóng to chữ"
                title="Phóng to chữ"
              >
                <ZoomIn className="h-3.5 w-3.5" />
              </button>
            </div>

            {!isMobile && (
              <button
                type="button"
                onClick={() => setPreferSinglePage((v) => !v)}
                className="inline-flex items-center gap-1 rounded border border-[#D4CBB8] bg-[#FBF8F1] px-2.5 py-1 text-xs font-medium text-[#4E463E] hover:bg-[#EFE9DA] whitespace-nowrap cursor-pointer"
                title={isTwoPageSpread ? 'Chuyển sang chế độ 1 trang' : 'Chuyển sang chế độ 2 trang'}
              >
                {isTwoPageSpread ? (
                  <>
                    <FileText className="h-3.5 w-3.5" />
                    <span>1 trang</span>
                  </>
                ) : (
                  <>
                    <Columns2 className="h-3.5 w-3.5" />
                    <span>2 trang</span>
                  </>
                )}
              </button>
            )}

            <button
              type="button"
              onClick={handleToggleFullscreen}
              className="inline-flex items-center justify-center rounded border border-[#D4CBB8] bg-[#FBF8F1] p-1.5 text-[#4E463E] hover:bg-[#EFE9DA] cursor-pointer"
              title={isFullscreen ? 'Thoát toàn màn hình' : 'Chế độ đọc toàn màn hình'}
              aria-label="Toàn màn hình"
            >
              {isFullscreen ? (
                <Minimize2 className="h-3.5 w-3.5" />
              ) : (
                <Maximize2 className="h-3.5 w-3.5" />
              )}
            </button>
          </div>
        </div>
        {/* Thin progress track */}
        <div className="h-[2px] w-full bg-[#DFD8C8]">
          <div
            className="h-full bg-[#9B1B30] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Main Flipbook Desk Stage */}
      <main className="relative mx-auto flex w-full max-w-[1380px] flex-1 flex-col items-center px-3 py-5 sm:px-6 lg:px-8 lg:py-7">
        <div className="relative flex w-full items-stretch justify-center">
          {/* Clickable Left Outer Edge / Page Turn Zone */}
          <button
            type="button"
            disabled={!canGoPrev}
            onClick={goPrev}
            aria-label="Trang trước"
            className={`group hidden xl:flex w-11 shrink-0 items-center justify-center rounded-l-lg transition-colors ${
              canGoPrev
                ? 'cursor-pointer text-[#665E54] hover:bg-[#E2DAC8]/70 hover:text-[#9B1B30]'
                : 'cursor-default text-[#C5BCA8]'
            }`}
          >
            <ChevronLeft className="h-6 w-6 transition-transform group-hover:-translate-x-0.5" />
          </button>

          {/* Animated Book Spread Container */}
          <div className="w-full max-w-[1220px] overflow-hidden rounded-sm book-spread-shadow bg-[#FBF8F1]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`${isTwoPageSpread ? '2p' : '1p'}-${leftPage.digitalPage}`}
                initial={{ opacity: 0.4, x: direction * 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0.4, x: direction * -18 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className={`grid min-h-[640px] ${
                  isTwoPageSpread ? 'grid-cols-2' : 'grid-cols-1 max-w-3xl mx-auto'
                }`}
              >
                {renderPageColumn(leftPage, isTwoPageSpread ? 'left' : 'single')}
                {isTwoPageSpread && rightPage ? (
                  renderPageColumn(rightPage, 'right')
                ) : isTwoPageSpread ? (
                  <div className="page-gutter-right flex flex-col items-center justify-center bg-[#F6F2E8] p-8 text-center text-[#665E54]">
                    <p className="font-editorial-display text-xl font-semibold text-[#1E1B18]">
                      Hết Chương 1
                    </p>
                    <p className="mt-1 text-xs">
                      Bạn có thể chuyển sang bảng Ôn tập để xem lại toàn bộ ghi chú và khái niệm.
                    </p>
                  </div>
                ) : null}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Clickable Right Outer Edge / Page Turn Zone */}
          <button
            type="button"
            disabled={!canGoNext}
            onClick={goNext}
            aria-label="Trang sau"
            className={`group hidden xl:flex w-11 shrink-0 items-center justify-center rounded-r-lg transition-colors ${
              canGoNext
                ? 'cursor-pointer text-[#665E54] hover:bg-[#E2DAC8]/70 hover:text-[#9B1B30]'
                : 'cursor-default text-[#C5BCA8]'
            }`}
          >
            <ChevronRight className="h-6 w-6 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>

        {/* Bottom Flipbook Pagination Bar */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-3 rounded-md border border-[#D4CBB8] bg-[#FBF8F1] px-4 py-2 shadow-sm">
          <button
            type="button"
            disabled={!canGoPrev}
            onClick={goPrev}
            className="inline-flex items-center gap-1 rounded px-2.5 py-1 text-xs font-medium text-[#1E1B18] hover:bg-[#EFE9DA] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Trang trước</span>
          </button>

          <form onSubmit={handlePageJumpSubmit} className="flex items-center gap-1.5 text-xs">
            <span className="text-[#665E54]">Trang</span>
            <input
              type="text"
              inputMode="numeric"
              value={pageInput}
              onChange={(e) => setPageInput(e.target.value)}
              aria-label="Nhập số trang"
              className="font-mono w-11 rounded border border-[#D4CBB8] bg-white px-1.5 py-0.5 text-center text-xs tabular-nums text-[#1E1B18] focus:border-[#9B1B30] focus:outline-none"
            />
            <span className="font-mono tabular-nums text-[#665E54]">
              / {TOTAL_DIGITAL_PAGES}
            </span>
          </form>

          <button
            type="button"
            disabled={!canGoNext}
            onClick={goNext}
            className="inline-flex items-center gap-1 rounded px-2.5 py-1 text-xs font-medium text-[#1E1B18] hover:bg-[#EFE9DA] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            <span>Trang sau</span>
            <ChevronRight className="h-4 w-4" />
          </button>

          <span className="hidden sm:inline text-[11px] text-[#8A7F72]">
            Dùng phím mũi tên ← → để lật trang · Bôi đen văn bản để đánh dấu hoặc hỏi AI
          </span>
        </div>
      </main>

      {/* Contextual Floating Selection Toolbar */}
      {pendingSelection && (
        <SelectionToolbar
          selection={pendingSelection}
          palette={palette}
          onHighlight={(color) => {
            onAddHighlight(pendingSelection, color);
            window.getSelection()?.removeAllRanges();
            setPendingSelection(null);
          }}
          onHighlightAndNote={(color) => {
            onAddHighlightAndNote(pendingSelection, color);
            window.getSelection()?.removeAllRanges();
            setPendingSelection(null);
          }}
          onAskAi={() => {
            const locPage = CHAPTER_1_PAGES.find(
              (p) => p.digitalPage === pendingSelection.pageNumber
            );
            const block = locPage?.blocks.find(
              (b) => b.blockId === pendingSelection.blockId
            );
            onAskAiPassage({
              text: pendingSelection.selectedText,
              blockId: pendingSelection.blockId,
              sectionId: pendingSelection.sectionId,
              pageNumber: pendingSelection.pageNumber,
              originalPageRef: block?.originalPageRef,
              englishOriginal: block?.enText,
            });
            window.getSelection()?.removeAllRanges();
            setPendingSelection(null);
          }}
        />
      )}

      {/* Existing Highlight Action Popover */}
      {activeHighlightPopover && (
        <HighlightPopover
          highlight={activeHighlightPopover.highlight}
          position={activeHighlightPopover.position}
          palette={palette}
          onChangeColor={(id, color) => {
            onChangeHighlightColor(id, color);
            setActiveHighlightPopover((prev) =>
              prev ? { ...prev, highlight: { ...prev.highlight, colorKey: color } } : null
            );
          }}
          onAttachNote={onAttachNoteToHighlight}
          onAskAi={(hl) => {
            const locPage = CHAPTER_1_PAGES.find((p) => p.digitalPage === hl.pageNumber);
            const block = locPage?.blocks.find((b) => b.blockId === hl.blockId);
            onAskAiPassage({
              text: hl.selectedText,
              blockId: hl.blockId,
              sectionId: hl.sectionId,
              pageNumber: hl.pageNumber,
              originalPageRef: block?.originalPageRef,
              englishOriginal: block?.enText,
            });
          }}
          onRemove={onRemoveHighlight}
          onClose={() => setActiveHighlightPopover(null)}
        />
      )}
    </div>
  );
};
