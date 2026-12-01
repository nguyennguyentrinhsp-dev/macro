export type BlockType =
  | 'chapter_hero'
  | 'section_header'
  | 'subsection_header'
  | 'paragraph'
  | 'definition'
  | 'bullet_list'
  | 'case_study'
  | 'in_the_news'
  | 'fyi'
  | 'quick_quiz'
  | 'table_principles'
  | 'summary'
  | 'key_concepts'
  | 'review_questions'
  | 'problems'
  | 'quote'
  | 'cartoon_note';

export interface ContentBlock {
  blockId: string;
  sectionId: string;
  type: BlockType;
  originalPageRef: string;
  titleVi?: string;
  titleEn?: string;
  subtitleVi?: string;
  subtitleEn?: string;
  authorLine?: string;
  sourceLine?: string;
  imageUrl?: string;
  imageCaptionVi?: string;
  imageCaptionEn?: string;
  viText: string;
  enText?: string;
  itemsVi?: string[];
  itemsEn?: string[];
  termId?: string;
  dropCap?: boolean;
  /** Optional structured items for numbered exercises with sub-parts */
  exercises?: ExerciseItem[];
  /** Optional structured table groups for Table 1 */
  tableGroups?: {
    groupTitleVi: string;
    groupTitleEn: string;
    rows: { num: number; vi: string; en: string }[];
  }[];
  /** Optional key concepts list */
  conceptsList?: { termId: string; viTerm: string; enTerm: string; origPage: number }[];
}

export interface ExerciseItem {
  number: number;
  promptVi: string;
  promptEn: string;
  subParts?: { label: string; vi: string; en: string }[];
}

export interface SectionNode {
  id: string;
  number: string;
  titleVi: string;
  titleEn: string;
  level: 1 | 2;
  startDigitalPage: number;
  originalPageRange: string;
  parentId?: string;
}

export interface FlipPage {
  digitalPage: number;
  originalPageRange: string;
  runningHeaderLeft: string;
  runningHeaderRight: string;
  sectionId: string;
  blocks: ContentBlock[];
}

export interface TermEntry {
  id: string;
  enTerm: string;
  viTerm: string;
  definitionVi: string;
  definitionEn: string;
  firstOccurrenceOrigPage: number;
  firstOccurrenceDigitalPage: number;
  alternativesVi: string[];
  translationDecision: string;
  sectionId: string;
}

export type HighlightColorKey = 'yellow' | 'blue' | 'green' | 'pink' | 'purple';

export interface HighlightColorConfig {
  key: HighlightColorKey;
  labelVi: string;
  purposeVi: string;
  bgHex: string;
  borderHex: string;
}

export interface TextHighlight {
  id: string;
  chapterId: string;
  sectionId: string;
  pageNumber: number;
  blockId: string;
  startOffset: number;
  endOffset: number;
  selectedText: string;
  colorKey: HighlightColorKey;
  createdAt: string;
}

export type NoteCategory =
  | 'important'
  | 'question'
  | 'definition'
  | 'interpretation'
  | 'example'
  | 'revision'
  | 'further_research';

export type NoteType = 'highlight' | 'margin' | 'general';

export interface StudyNote {
  id: string;
  chapterId: string;
  type: NoteType;
  highlightId?: string;
  blockId?: string;
  pageNumber?: number;
  sectionId?: string;
  passageExcerpt?: string;
  category: NoteCategory;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

export interface BookmarkEntry {
  id: string;
  chapterId: string;
  pageNumber: number;
  sectionId: string;
  sectionTitleVi: string;
  originalPageRange: string;
  note?: string;
  createdAt: string;
}

export type SectionProgressStatus =
  | 'not_started'
  | 'reading'
  | 'completed'
  | 'needs_review';

export interface ReadingProgress {
  chapterId: string;
  visitedPages: number[];
  lastOpenedPage: number;
  totalReadingSeconds: number;
  sectionStatuses: Record<string, SectionProgressStatus>;
  updatedAt: string;
}

export interface StudyState {
  highlights: TextHighlight[];
  notes: StudyNote[];
  bookmarks: BookmarkEntry[];
  progress: ReadingProgress;
  colorPalette: Record<HighlightColorKey, HighlightColorConfig>;
  showInlineEnglishOnDefs: boolean;
}
