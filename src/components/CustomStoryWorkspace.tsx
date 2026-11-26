import { useState } from 'react';
import { Loader2, Wand2, Download, Play } from 'lucide-react';
import type { StorySegment } from '../data/storyData';
import type { CachedAudioClip } from '../types/audio';
import { SegmentBlock } from './SegmentBlock';

interface CustomStoryWorkspaceProps {
  customTitle: string;
  customSegments: StorySegment[];
  activeSegmentId: string | null;
  isPlaying: boolean;
  loadingSegmentIds: Record<string, boolean>;
  segmentErrors: Record<string, string>;
  getSegmentClip: (segmentId: string) => CachedAudioClip | undefined;
  isBatchSynthesizing: boolean;
  batchProgressText: string | null;
  onSegmentsDirected: (title: string, segments: StorySegment[]) => void;
  onPlayOrToggleSegment: (segment: StorySegment) => void;
  onRegenerateSegment: (segment: StorySegment) => void;
  onDownloadSegment: (segment: StorySegment) => void;
  onUpdateSegment: (
    segmentId: string,
    updated: Pick<StorySegment, 'emotionLabel' | 'pacingLabel' | 'stylePrompt' | 'femaleStylePrompt' | 'paragraphs'>
  ) => void;
  onSynthesizeAndDownloadAllCustom: () => void;
  onStartListeningCustom: () => void;
}

const SAMPLE_CUSTOM_TEXT = `Đêm mưa cuối thu, tiệm sách cũ bên góc đường Trần Quý Cáp chỉ còn lại ánh đèn vàng đục.
Minh khép cuốn sổ tay đã sờn gáy, ngẩng đầu nhìn những giọt nước trượt dài trên ô cửa kính mờ hơi lạnh.
Lan: Anh còn định ngồi đây tới lúc bác chủ đóng cửa luôn hả?
Minh: Đợi tạnh mưa chút đã. Về giờ này ướt hết sách của em mất.
Ngoài kia, tiếng xe cộ thưa dần, để lại một khoảng lặng vừa đủ để cả hai nghe thấy tiếng đồng hồ treo tường tích tắc đều đặn.`;

export function CustomStoryWorkspace({
  customTitle,
  customSegments,
  activeSegmentId,
  isPlaying,
  loadingSegmentIds,
  segmentErrors,
  getSegmentClip,
  isBatchSynthesizing,
  batchProgressText,
  onSegmentsDirected,
  onPlayOrToggleSegment,
  onRegenerateSegment,
  onDownloadSegment,
  onUpdateSegment,
  onSynthesizeAndDownloadAllCustom,
  onStartListeningCustom,
}: CustomStoryWorkspaceProps) {
  const [inputText, setInputText] = useState('');
  const [isDirecting, setIsDirecting] = useState(false);
  const [directError, setDirectError] = useState<string | null>(null);

  const handleAnalyzeProsody = async () => {
    const trimmed = inputText.trim();
    if (trimmed.length < 20) {
      setDirectError('Vui lòng nhập ít nhất 20 ký tự truyện hoặc đoạn văn để phân tích ngữ điệu.');
      return;
    }

    setIsDirecting(true);
    setDirectError(null);

    try {
      const response = await fetch('/api/story/direct', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: trimmed }),
      });

      const data = (await response.json()) as {
        error?: string;
        storyTitle?: string;
        segments?: Array<{
          title: string;
          emotionLabel: string;
          pacingLabel: string;
          stylePrompt: string;
          femaleStylePrompt: string;
          paragraphs: string[];
        }>;
      };

      if (!response.ok || !data.segments) {
        throw new Error(data.error || 'Không thể phân tích ngữ điệu văn bản.');
      }

      const mapped: StorySegment[] = data.segments.map((seg, idx) => ({
        id: `custom-${Date.now()}-${idx + 1}`,
        chapterId: 'custom',
        order: idx + 1,
        title: seg.title || `Phân đoạn ${idx + 1}`,
        emotionLabel: seg.emotionLabel || 'Tự nhiên · Truyền cảm',
        pacingLabel: seg.pacingLabel || 'Nhịp kể vừa phải',
        stylePrompt: seg.stylePrompt,
        femaleStylePrompt: seg.femaleStylePrompt,
        paragraphs: seg.paragraphs,
      }));

      onSegmentsDirected(data.storyTitle || 'Văn bản tùy chỉnh', mapped);
    } catch (err) {
      setDirectError(err instanceof Error ? err.message : 'Đã xảy ra lỗi khi phân tích văn bản.');
    } finally {
      setIsDirecting(false);
    }
  };

  return (
    <section id="van-ban-rieng" className="space-y-8">
      <div className="border-b border-[#F4F1EA]/12 pb-6">
        <p className="text-xs font-medium text-[#D99B43]">Văn bản riêng · Đạo diễn ngữ điệu tự động</p>
        <h2 className="font-literary mt-2 text-2xl font-semibold text-[#F4F1EA] sm:text-3xl">
          Chuyển truyện hoặc đoạn văn bất kỳ thành giọng kể
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#A19E95]">
          Dán văn bản tiếng Việt của bạn vào khung bên dưới. Hệ thống sẽ giữ nguyên từng câu chữ, tự động chia phân đoạn và gắn chỉ dẫn nhấn nhá ngữ điệu phù hợp với cảm xúc từng cảnh.
        </p>

        <div className="mt-6">
          <label htmlFor="custom-story-textarea" className="sr-only">
            Nhập nội dung truyện tiếng Việt
          </label>
          <textarea
            id="custom-story-textarea"
            rows={8}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Dán truyện ngắn, kịch bản hoặc đoạn văn kể chuyện của bạn tại đây (hỗ trợ cả lời thoại dạng Tên: Nội dung)..."
            className="font-literary w-full rounded-lg border border-[#F4F1EA]/14 bg-[#111115] p-4 text-[15px] leading-relaxed text-[#F4F1EA] placeholder:text-[#6E6C66] focus:border-[#D99B43] focus:outline-none"
          />

          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleAnalyzeProsody}
                disabled={isDirecting}
                className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-md bg-[#D99B43] px-4 py-2 text-xs font-semibold text-[#09090B] transition-colors hover:bg-[#E5AC58] disabled:cursor-wait disabled:opacity-70 whitespace-nowrap"
              >
                {isDirecting ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Wand2 className="h-4 w-4" />
                )}
                <span>{isDirecting ? 'Đang phân tích ngữ điệu...' : 'Phân tích & gắn ngữ điệu kể chuyện'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setInputText(SAMPLE_CUSTOM_TEXT);
                  setDirectError(null);
                }}
                className="min-h-[42px] cursor-pointer rounded-md border border-[#F4F1EA]/14 px-3.5 py-2 text-xs font-medium text-[#C8C4BA] transition-colors hover:border-[#F4F1EA]/30 hover:text-[#F4F1EA] whitespace-nowrap"
              >
                Dùng đoạn mẫu ngắn
              </button>
            </div>

            <span className="tabular-time text-xs text-[#8C8980]">{inputText.length.toLocaleString('vi-VN')} / 15.000 ký tự</span>
          </div>

          {directError && (
            <div role="alert" className="mt-4 rounded-md border border-[#EF4444]/35 bg-[#EF4444]/10 px-4 py-3 text-xs text-[#FCA5A5]">
              {directError}
            </div>
          )}
        </div>
      </div>

      {/* Directed Custom Segments */}
      {customSegments.length > 0 && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs text-[#A19E95]">Kịch bản ngữ điệu đã tạo · {customSegments.length} phân đoạn</p>
              <h3 className="font-literary mt-1 text-xl font-semibold text-[#F4F1EA]">{customTitle}</h3>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={onStartListeningCustom}
                className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-md bg-[#D99B43] px-4 py-2 text-xs font-semibold text-[#09090B] transition-colors hover:bg-[#E5AC58] whitespace-nowrap"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>Nghe toàn bộ</span>
              </button>

              <button
                type="button"
                onClick={onSynthesizeAndDownloadAllCustom}
                disabled={isBatchSynthesizing}
                className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-md border border-[#F4F1EA]/16 bg-[#131317] px-4 py-2 text-xs font-medium text-[#F4F1EA] transition-colors hover:border-[#F4F1EA]/32 disabled:opacity-65 whitespace-nowrap"
              >
                {isBatchSynthesizing ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-[#D99B43]" />
                ) : (
                  <Download className="h-3.5 w-3.5 text-[#D99B43]" />
                )}
                <span>{batchProgressText || 'Tạo & tải WAV trọn bài'}</span>
              </button>
            </div>
          </div>

          <div className="space-y-5">
            {customSegments.map((segment) => {
              const clip = getSegmentClip(segment.id);
              return (
                <SegmentBlock
                  key={segment.id}
                  segment={segment}
                  isActive={activeSegmentId === segment.id}
                  isPlaying={isPlaying}
                  isLoading={Boolean(loadingSegmentIds[segment.id])}
                  hasCachedAudio={Boolean(clip)}
                  cachedDuration={clip?.durationSeconds}
                  errorMessage={segmentErrors[segment.id]}
                  onPlayOrToggle={() => onPlayOrToggleSegment(segment)}
                  onRegenerate={() => onRegenerateSegment(segment)}
                  onDownload={() => onDownloadSegment(segment)}
                  onUpdateSegment={(updated) => onUpdateSegment(segment.id, updated)}
                />
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
