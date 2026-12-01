import React, { useRef, useState } from 'react';
import { Download, Upload, RotateCcw } from 'lucide-react';
import { CHAPTER_1_SECTIONS, TOTAL_DIGITAL_PAGES } from '../../data/chapter1';
import type { ReadingProgress, SectionProgressStatus } from '../../types/book';

interface TocProgressPanelProps {
  currentPage: number;
  progress: ReadingProgress;
  highlightCount: number;
  noteCount: number;
  onJumpToPage: (page: number) => void;
  onChangeSectionStatus: (sectionId: string, status: SectionProgressStatus) => void;
  onExportJson: () => void;
  onImportJson: (file: File) => Promise<{ ok: boolean; message: string }>;
}

const STATUS_LABELS: Record<SectionProgressStatus, string> = {
  not_started: 'Chưa đọc',
  reading: 'Đang đọc',
  completed: 'Hoàn thành',
  needs_review: 'Cần ôn lại',
};

function formatReadingDuration(seconds: number): string {
  if (seconds < 60) return `${seconds} giây`;
  const mins = Math.floor(seconds / 60);
  if (mins < 60) return `${mins} phút`;
  const hrs = Math.floor(mins / 60);
  const remMins = mins % 60;
  return `${hrs} giờ ${remMins} phút`;
}

export const TocProgressPanel: React.FC<TocProgressPanelProps> = ({
  currentPage,
  progress,
  highlightCount,
  noteCount,
  onJumpToPage,
  onChangeSectionStatus,
  onExportJson,
  onImportJson,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [importFeedback, setImportFeedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  const pct = Math.round((progress.visitedPages.length / TOTAL_DIGITAL_PAGES) * 100);
  const completedCount = Object.values(progress.sectionStatuses).filter(
    (s) => s === 'completed'
  ).length;

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const res = await onImportJson(file);
    setImportFeedback(res);
    e.target.value = '';
  };

  return (
    <div className="space-y-5">
      {/* Supportive Reading Progress Summary */}
      <section className="rounded border border-[#DED6C6] bg-[#F4EFE3] p-3.5">
        <div className="flex items-baseline justify-between">
          <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#9B1B30]">
            Tiến độ học tập Chương 1
          </h3>
          <span className="font-mono text-sm font-semibold tabular-nums text-[#1E1B18]">
            {pct}%
          </span>
        </div>
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#DED6C6]">
          <div
            className="h-full bg-[#9B1B30] transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>

        <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 text-xs">
          <div className="flex justify-between border-b border-[#E5DEC9] pb-1">
            <dt className="text-[#665E54]">Số trang đã mở</dt>
            <dd className="font-mono font-medium tabular-nums text-[#1E1B18]">
              {progress.visitedPages.length}/{TOTAL_DIGITAL_PAGES}
            </dd>
          </div>
          <div className="flex justify-between border-b border-[#E5DEC9] pb-1">
            <dt className="text-[#665E54]">Thời gian đọc</dt>
            <dd className="font-mono font-medium tabular-nums text-[#1E1B18]">
              {formatReadingDuration(progress.totalReadingSeconds)}
            </dd>
          </div>
          <div className="flex justify-between border-b border-[#E5DEC9] pb-1">
            <dt className="text-[#665E54]">Đoạn đánh dấu</dt>
            <dd className="font-mono font-medium tabular-nums text-[#1E1B18]">
              {highlightCount}
            </dd>
          </div>
          <div className="flex justify-between border-b border-[#E5DEC9] pb-1">
            <dt className="text-[#665E54]">Ghi chú cá nhân</dt>
            <dd className="font-mono font-medium tabular-nums text-[#1E1B18]">
              {noteCount}
            </dd>
          </div>
        </dl>

        <div className="mt-2.5 flex items-center justify-between text-[11px] text-[#665E54]">
          <span>
            Mục hoàn thành:{' '}
            <strong className="font-mono tabular-nums text-[#1E1B18]">
              {completedCount}/{CHAPTER_1_SECTIONS.length}
            </strong>
          </span>
          {progress.lastOpenedPage !== currentPage && (
            <button
              type="button"
              onClick={() => onJumpToPage(progress.lastOpenedPage)}
              className="inline-flex items-center gap-1 font-medium text-[#9B1B30] hover:underline cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Về trang gần nhất ({progress.lastOpenedPage})</span>
            </button>
          )}
        </div>
      </section>

      {/* Table of Contents Tree */}
      <section>
        <h3 className="mb-2 text-xs font-bold uppercase tracking-[0.12em] text-[#574F46]">
          Mục lục Chương 1
        </h3>
        <div className="space-y-1.5">
          {CHAPTER_1_SECTIONS.map((sec) => {
            const status = progress.sectionStatuses[sec.id] || 'not_started';
            const isCurrent = currentPage === sec.startDigitalPage;
            return (
              <div
                key={sec.id}
                className={`rounded border px-3 py-2 transition-colors ${
                  sec.level === 2 ? 'ml-3.5' : ''
                } ${
                  isCurrent
                    ? 'border-[#9B1B30]/50 bg-[#9B1B30]/5'
                    : 'border-[#E5DEC9] bg-[#FBF8F1] hover:border-[#CFC5B1]'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onJumpToPage(sec.startDigitalPage)}
                    className="text-left flex-1 cursor-pointer group"
                  >
                    <div className="text-[11px] font-semibold text-[#9B1B30]">
                      {sec.number} ·{' '}
                      <span className="font-mono text-[#7A7064]">
                        Tr. {sec.startDigitalPage} ({sec.originalPageRange})
                      </span>
                    </div>
                    <div className="mt-0.5 text-[13px] font-medium leading-snug text-[#1E1B18] group-hover:text-[#9B1B30]">
                      {sec.titleVi}
                    </div>
                  </button>

                  <select
                    value={status}
                    onChange={(e) =>
                      onChangeSectionStatus(
                        sec.id,
                        e.target.value as SectionProgressStatus
                      )
                    }
                    aria-label={`Trạng thái mục ${sec.titleVi}`}
                    className="rounded border border-[#D8CEBA] bg-white px-1.5 py-0.5 text-[11px] text-[#4E463E] focus:border-[#9B1B30] focus:outline-none cursor-pointer shrink-0"
                  >
                    {(Object.keys(STATUS_LABELS) as SectionProgressStatus[]).map((k) => (
                      <option key={k} value={k}>
                        {STATUS_LABELS[k]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Backup & Restore */}
      <section className="rounded border border-[#DED6C6] bg-[#F4EFE3] p-3.5">
        <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#574F46]">
          Sao lưu & Khôi phục dữ liệu học tập
        </h3>
        <p className="mt-1 text-xs leading-relaxed text-[#665E54]">
          Mọi đánh dấu, ghi chú và tiến độ được lưu tự động trên trình duyệt. Bạn có thể xuất tệp JSON để sao lưu hoặc chuyển sang máy khác.
        </p>
        <div className="mt-2.5 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={onExportJson}
            className="inline-flex items-center gap-1.5 rounded border border-[#CFC5B1] bg-[#FBF8F1] px-3 py-1.5 text-xs font-medium text-[#1E1B18] hover:bg-[#EFE9DA] cursor-pointer"
          >
            <Download className="h-3.5 w-3.5 text-[#9B1B30]" />
            <span>Xuất sao lưu JSON</span>
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded border border-[#CFC5B1] bg-[#FBF8F1] px-3 py-1.5 text-xs font-medium text-[#1E1B18] hover:bg-[#EFE9DA] cursor-pointer"
          >
            <Upload className="h-3.5 w-3.5 text-[#9B1B30]" />
            <span>Nhập dữ liệu JSON</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>
        {importFeedback && (
          <p
            className={`mt-2 text-xs font-medium ${
              importFeedback.ok ? 'text-emerald-800' : 'text-[#9B1B30]'
            }`}
          >
            {importFeedback.message}
          </p>
        )}
      </section>
    </div>
  );
};
