import { useState } from 'react';
import { Play, Download, Loader2, BookOpen } from 'lucide-react';
import type { StoryChapter } from '../data/storyData';

interface StoryHeroProps {
  chapter: StoryChapter;
  totalChapters: number;
  totalSegments: number;
  synthesizedCount: number;
  isBatchSynthesizing: boolean;
  batchProgressText: string | null;
  onStartListeningChapter: () => void;
  onSynthesizeAndDownloadChapter: () => void;
  onDownloadAllSynthesized: () => void;
}

export function StoryHero({
  chapter,
  totalChapters,
  totalSegments,
  synthesizedCount,
  isBatchSynthesizing,
  batchProgressText,
  onStartListeningChapter,
  onSynthesizeAndDownloadChapter,
  onDownloadAllSynthesized,
}: StoryHeroProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="top" className="border-b border-[#F4F1EA]/10">
      <div className="mx-auto max-w-[1380px] px-5 pt-10 pb-10 sm:px-8 lg:pt-14 lg:pb-12">
        {/* 2-Column Balanced Split Hero */}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Typographic Anchor */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-xs font-medium text-[#A19E95]">
                <span>Truyện ngắn audio</span>
                <span className="mx-2" aria-hidden="true">·</span>
                <span>Phạm Quang Dũng &amp; Nguyễn Trần Thục Anh</span>
              </p>

              <h1
                className="font-literary mt-4 text-[clamp(2.25rem,4vw,3.4rem)] font-semibold leading-[1.12] tracking-tight text-[#F4F1EA]"
                style={{ textWrap: 'balance' }}
              >
                Lời Hứa Bến Đá Long Hải
              </h1>

              <p className="mt-5 max-w-xl text-[15px] leading-[1.7] text-[#C8C4BA]">
                Toàn văn câu chuyện được dàn dựng thành bảy hồi kịch tính với chỉ dẫn ngữ điệu riêng cho từng phân đoạn — từ tiếng cãi vã nắng tháng Tư đến khoảng lặng cuối cùng bên trụ neo hoen gỉ. Chọn giọng kể đơn vai truyền cảm hoặc kịch truyền thanh hai giọng để thưởng thức ngay.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onStartListeningChapter}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-md bg-[#D99B43] px-5 py-2.5 text-sm font-semibold text-[#09090B] transition-colors duration-150 hover:bg-[#E5AC58] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F1EA]"
              >
                <Play className="h-4 w-4 fill-current" />
                <span>Nghe Hồi {chapter.roman}: {chapter.title}</span>
              </button>

              <button
                type="button"
                onClick={onSynthesizeAndDownloadChapter}
                disabled={isBatchSynthesizing}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-md border border-[#F4F1EA]/18 bg-[#131317] px-4 py-2.5 text-sm font-medium text-[#F4F1EA] transition-colors duration-150 hover:border-[#F4F1EA]/35 hover:bg-[#1A1A20] disabled:cursor-wait disabled:opacity-65 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99B43]"
              >
                {isBatchSynthesizing ? (
                  <Loader2 className="h-4 w-4 animate-spin text-[#D99B43]" />
                ) : (
                  <Download className="h-4 w-4 text-[#D99B43]" />
                )}
                <span>{batchProgressText || `Tạo & tải WAV Hồi ${chapter.roman}`}</span>
              </button>

              {synthesizedCount > 1 && (
                <button
                  type="button"
                  onClick={onDownloadAllSynthesized}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 px-3 py-2.5 text-sm font-medium text-[#A19E95] transition-colors duration-150 hover:text-[#F4F1EA] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99B43]"
                >
                  <Download className="h-4 w-4" />
                  <span>Ghép &amp; tải {synthesizedCount} đoạn đã tạo</span>
                </button>
              )}
            </div>
          </div>

          {/* Right Editorial Media Plate */}
          <div className="relative min-h-[260px] overflow-hidden rounded-lg border border-[#F4F1EA]/12 bg-[#121216] lg:col-span-6 lg:min-h-[340px]">
            {!imageError ? (
              <img
                key={chapter.coverImage}
                src={chapter.coverImage}
                alt={chapter.coverAlt}
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="h-full w-full object-cover transition-opacity duration-300"
              />
            ) : (
              <div className="flex h-full min-h-[260px] w-full flex-col items-center justify-center bg-gradient-to-br from-[#19191F] via-[#121216] to-[#0B0B0D] p-8 text-center">
                <BookOpen className="h-8 w-8 text-[#D99B43]/70" />
                <p className="font-literary mt-3 text-lg text-[#F4F1EA]">Hồi {chapter.roman}: {chapter.title}</p>
              </div>
            )}

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/90 via-[#09090B]/30 to-transparent" />

            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
              <p className="text-xs font-medium text-[#D99B43]">
                Hồi {chapter.roman} · {chapter.title}
              </p>
              <p className="font-literary mt-1.5 text-sm italic leading-relaxed text-[#F4F1EA]/92">
                “{chapter.coverCaption}”
              </p>
            </div>
          </div>
        </div>

        {/* Full-Width Editorial Metadata Strip Below Hero Split */}
        <div className="mt-10 grid grid-cols-2 gap-6 border-t border-[#F4F1EA]/10 pt-6 sm:grid-cols-4">
          <div>
            <p className="tabular-time text-lg font-medium text-[#F4F1EA]">0{totalChapters} hồi</p>
            <p className="mt-1 text-xs text-[#A19E95]">Giữ nguyên văn bản gốc</p>
          </div>
          <div>
            <p className="tabular-time text-lg font-medium text-[#F4F1EA]">{totalSegments} phân đoạn</p>
            <p className="mt-1 text-xs text-[#A19E95]">Nhấn nhá ngữ điệu theo cảnh</p>
          </div>
          <div>
            <p className="tabular-time text-lg font-medium text-[#F4F1EA]">
              {synthesizedCount}/{totalSegments} đoạn
            </p>
            <p className="mt-1 text-xs text-[#A19E95]">Âm thanh đã tạo sẵn trong phiên</p>
          </div>
          <div>
            <p className="tabular-time text-lg font-medium text-[#F4F1EA]">24 kHz WAV</p>
            <p className="mt-1 text-xs text-[#A19E95]">Ghép mạch lạc, tải về máy trực tiếp</p>
          </div>
        </div>
      </div>
    </section>
  );
}
