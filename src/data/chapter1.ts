import { CHAPTER_1_META, CHAPTER_1_SECTIONS } from './chapter1Meta';
import { CHAPTER_1_PAGES_PART_1 } from './chapter1Pages1';
import { CHAPTER_1_PAGES_PART_2 } from './chapter1Pages2';
import type { ContentBlock, FlipPage, SectionNode } from '../types/book';

export { CHAPTER_1_META, CHAPTER_1_SECTIONS };

export const CHAPTER_1_PAGES: FlipPage[] = [
  ...CHAPTER_1_PAGES_PART_1,
  ...CHAPTER_1_PAGES_PART_2,
];

export const TOTAL_DIGITAL_PAGES = CHAPTER_1_PAGES.length;

export function getSectionById(sectionId: string): SectionNode | undefined {
  return CHAPTER_1_SECTIONS.find((s) => s.id === sectionId);
}

export function getPageByNumber(pageNumber: number): FlipPage | undefined {
  return CHAPTER_1_PAGES.find((p) => p.digitalPage === pageNumber);
}

export function findBlockLocation(blockId: string): {
  page: FlipPage;
  block: ContentBlock;
} | null {
  for (const page of CHAPTER_1_PAGES) {
    const found = page.blocks.find((b) => b.blockId === blockId);
    if (found) {
      return { page, block: found };
    }
  }
  return null;
}

export function getSurroundingContextForBlock(blockId: string): string {
  for (const page of CHAPTER_1_PAGES) {
    const idx = page.blocks.findIndex((b) => b.blockId === blockId);
    if (idx !== -1) {
      const neighbors = page.blocks
        .slice(Math.max(0, idx - 1), Math.min(page.blocks.length, idx + 2))
        .map((b) => b.viText)
        .join('\n\n');
      return neighbors;
    }
  }
  return '';
}
