import React from 'react';
import { X } from 'lucide-react';
import { DRAWER_TAB_META, type DrawerTab } from './TopBar';
import { TocProgressPanel } from './drawer/TocProgressPanel';
import { HighlightsPanel } from './drawer/HighlightsPanel';
import { NotesPanel } from './drawer/NotesPanel';
import { BookmarksPanel } from './drawer/BookmarksPanel';
import { TerminologyPanel } from './drawer/TerminologyPanel';
import { ReviewPanel } from './drawer/ReviewPanel';
import { AiAssistantPanel, type AiPassageContext } from './drawer/AiAssistantPanel';
import type { SaveStatus } from '../hooks/useStudyStore';
import type {
  BookmarkEntry,
  HighlightColorConfig,
  HighlightColorKey,
  NoteCategory,
  NoteType,
  ReadingProgress,
  SectionProgressStatus,
  StudyNote,
  TermEntry,
  TextHighlight,
} from '../types/book';

interface StudyDrawerProps {
  activeTab: DrawerTab | null;
  onSelectTab: (tab: DrawerTab) => void;
  onClose: () => void;
  currentPage: number;
  progress: ReadingProgress;
  highlights: TextHighlight[];
  notes: StudyNote[];
  bookmarks: BookmarkEntry[];
  palette: Record<HighlightColorKey, HighlightColorConfig>;
  saveStatus: SaveStatus;
  activeEditingNoteId: string | null;
  focusedTermId: string | null;
  aiContext: AiPassageContext | null;
  onJumpToPage: (page: number, blockId?: string) => void;
  onChangeSectionStatus: (sectionId: string, status: SectionProgressStatus) => void;
  onExportJson: () => void;
  onImportJson: (file: File) => Promise<{ ok: boolean; message: string }>;
  onChangeHighlightColor: (id: string, color: HighlightColorKey) => void;
  onUpdateColorConfig: (key: HighlightColorKey, updates: Partial<HighlightColorConfig>) => void;
  onAttachNoteToHighlight: (hl: TextHighlight) => void;
  onRemoveHighlight: (id: string) => void;
  onSelectNote: (noteId: string | null) => void;
  onCreateGeneralNote: () => void;
  onUpdateNote: (
    noteId: string,
    updates: Partial<Pick<StudyNote, 'title' | 'content' | 'category'>>
  ) => void;
  onDeleteNote: (noteId: string) => void;
  onExportMarkdown: () => void;
  onRemoveBookmark: (id: string) => void;
  onOpenTerm: (termId: string) => void;
  onAskAiPassage: (payload: AiPassageContext) => void;
  onClearAiContext: () => void;
  onSaveAiAsNote: (input: {
    type: NoteType;
    blockId?: string;
    pageNumber?: number;
    sectionId?: string;
    passageExcerpt?: string;
    category: NoteCategory;
    title: string;
    content: string;
  }) => void;
}

export const StudyDrawer: React.FC<StudyDrawerProps> = ({
  activeTab,
  onSelectTab,
  onClose,
  currentPage,
  progress,
  highlights,
  notes,
  bookmarks,
  palette,
  saveStatus,
  activeEditingNoteId,
  focusedTermId,
  aiContext,
  onJumpToPage,
  onChangeSectionStatus,
  onExportJson,
  onImportJson,
  onChangeHighlightColor,
  onUpdateColorConfig,
  onAttachNoteToHighlight,
  onRemoveHighlight,
  onSelectNote,
  onCreateGeneralNote,
  onUpdateNote,
  onDeleteNote,
  onExportMarkdown,
  onRemoveBookmark,
  onOpenTerm,
  onAskAiPassage,
  onClearAiContext,
  onSaveAiAsNote,
}) => {
  if (!activeTab) return null;

  const activeMeta = DRAWER_TAB_META.find((t) => t.id === activeTab);

  const handleAskAiTerm = (term: TermEntry) => {
    onAskAiPassage({
      text: `${term.viTerm} (${term.enTerm}): ${term.definitionVi}`,
      sectionId: term.sectionId,
      pageNumber: term.firstOccurrenceDigitalPage,
      originalPageRef: `tr. ${term.firstOccurrenceOrigPage}`,
      englishOriginal: `${term.enTerm}: ${term.definitionEn}`,
    });
  };

  return (
    <>
      {/* Backdrop on mobile/tablet */}
      <div
        onClick={onClose}
        className="fixed inset-0 z-40 bg-[#1E1B18]/35 lg:hidden"
        aria-hidden="true"
      />

      <aside
        aria-label="Không gian học tập Chương 1"
        className="fixed inset-y-0 right-0 z-50 flex w-full max-w-[440px] flex-col border-l border-[#D4CBB8] bg-[#EFE9DA] shadow-2xl lg:static lg:z-10 lg:h-[calc(100vh-57px)] lg:w-[400px] xl:w-[430px] lg:shrink-0 lg:shadow-none"
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#DED6C6] bg-[#FBF8F1] px-4 py-2.5">
          <div className="flex items-center gap-2">
            {activeMeta && <activeMeta.icon className="h-4 w-4 text-[#9B1B30]" />}
            <h2 className="font-editorial-display text-lg font-bold text-[#1E1B18]">
              {activeMeta?.label || 'Học tập'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded p-1 text-[#665E54] hover:bg-[#EFE9DA] hover:text-[#1E1B18] cursor-pointer"
            aria-label="Đóng bảng học tập"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Drawer Sub-tabs Strip */}
        <div className="flex overflow-x-auto border-b border-[#DED6C6] bg-[#F4EFE3] px-2 py-1.5 gap-1 editorial-scroll">
          {DRAWER_TAB_META.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectTab(tab.id)}
                className={`inline-flex items-center gap-1 rounded px-2.5 py-1 text-[11.5px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#9B1B30] text-white'
                    : 'text-[#4E463E] hover:bg-[#E5DEC9]'
                }`}
              >
                <Icon className="h-3 w-3" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Scrollable Panel Content */}
        <div className="flex-1 overflow-y-auto p-4 editorial-scroll">
          {activeTab === 'toc' && (
            <TocProgressPanel
              currentPage={currentPage}
              progress={progress}
              highlightCount={highlights.length}
              noteCount={notes.length}
              onJumpToPage={(p) => onJumpToPage(p)}
              onChangeSectionStatus={onChangeSectionStatus}
              onExportJson={onExportJson}
              onImportJson={onImportJson}
            />
          )}

          {activeTab === 'highlights' && (
            <HighlightsPanel
              highlights={highlights}
              palette={palette}
              onJumpToHighlight={(hl) => onJumpToPage(hl.pageNumber, hl.blockId)}
              onChangeColor={onChangeHighlightColor}
              onUpdateColorConfig={onUpdateColorConfig}
              onAttachNote={onAttachNoteToHighlight}
              onAskAi={(hl) =>
                onAskAiPassage({
                  text: hl.selectedText,
                  blockId: hl.blockId,
                  sectionId: hl.sectionId,
                  pageNumber: hl.pageNumber,
                })
              }
              onRemove={onRemoveHighlight}
            />
          )}

          {activeTab === 'notes' && (
            <NotesPanel
              notes={notes}
              saveStatus={saveStatus}
              activeEditingNoteId={activeEditingNoteId}
              onSelectNote={onSelectNote}
              onCreateGeneralNote={onCreateGeneralNote}
              onUpdateNote={onUpdateNote}
              onDeleteNote={onDeleteNote}
              onJumpToNotePassage={(note) => {
                if (note.pageNumber) {
                  onJumpToPage(note.pageNumber, note.blockId);
                }
              }}
              onExportMarkdown={onExportMarkdown}
            />
          )}

          {activeTab === 'bookmarks' && (
            <BookmarksPanel
              bookmarks={bookmarks}
              onJumpToPage={(p) => onJumpToPage(p)}
              onRemoveBookmark={onRemoveBookmark}
            />
          )}

          {activeTab === 'terminology' && (
            <TerminologyPanel
              focusedTermId={focusedTermId}
              onJumpToPage={(p) => onJumpToPage(p)}
              onAskAiTerm={handleAskAiTerm}
            />
          )}

          {activeTab === 'review' && (
            <ReviewPanel
              highlights={highlights}
              notes={notes}
              progress={progress}
              palette={palette}
              onJumpToPage={onJumpToPage}
              onEditNote={(noteId) => {
                onSelectNote(noteId);
                onSelectTab('notes');
              }}
              onOpenTerm={onOpenTerm}
            />
          )}

          {activeTab === 'ai' && (
            <AiAssistantPanel
              currentPage={currentPage}
              aiContext={aiContext}
              onClearContext={onClearAiContext}
              onSaveAsStudyNote={onSaveAiAsNote}
              onOpenNotesTab={() => onSelectTab('notes')}
            />
          )}
        </div>
      </aside>
    </>
  );
};
