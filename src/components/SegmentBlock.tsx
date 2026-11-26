import { useState } from 'react';
import { Play, Pause, Loader2, SlidersHorizontal, RotateCcw, Download, Check } from 'lucide-react';
import { PROSODY_PRESETS, type StorySegment } from '../data/storyData';
import { formatTimecode } from '../utils/wavUtils';

interface SegmentBlockProps {
  segment: StorySegment;
  isActive: boolean;
  isPlaying: boolean;
  isLoading: boolean;
  hasCachedAudio: boolean;
  cachedDuration?: number;
  errorMessage?: string;
  onPlayOrToggle: () => void;
  onRegenerate: () => void;
  onDownload: () => void;
  onUpdateSegment: (updated: Pick<StorySegment, 'emotionLabel' | 'pacingLabel' | 'stylePrompt' | 'femaleStylePrompt' | 'paragraphs'>) => void;
}

const DIALOGUE_REGEX = /^(Dũng|Thục Anh|Gia|Tùng|Đức|Quân|Nhân|Uy)\s*:\s*(.*)$/i;

export function SegmentBlock({
  segment,
  isActive,
  isPlaying,
  isLoading,
  hasCachedAudio,
  cachedDuration,
  errorMessage,
  onPlayOrToggle,
  onRegenerate,
  onDownload,
  onUpdateSegment,
}: SegmentBlockProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftEmotion, setDraftEmotion] = useState(segment.emotionLabel);
  const [draftPacing, setDraftPacing] = useState(segment.pacingLabel);
  const [draftStyle, setDraftStyle] = useState(segment.stylePrompt);
  const [draftFemaleStyle, setDraftFemaleStyle] = useState(segment.femaleStylePrompt);
  const [draftText, setDraftText] = useState(segment.paragraphs.join('\n\n'));

  const handleOpenEditor = () => {
    setDraftEmotion(segment.emotionLabel);
    setDraftPacing(segment.pacingLabel);
    setDraftStyle(segment.stylePrompt);
    setDraftFemaleStyle(segment.femaleStylePrompt);
    setDraftText(segment.paragraphs.join('\n\n'));
    setIsEditing((prev) => !prev);
  };

  const handleApplyPreset = (presetId: string) => {
    const preset = PROSODY_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setDraftEmotion(preset.emotionLabel);
    setDraftPacing(preset.pacingLabel);
    setDraftStyle(preset.stylePrompt);
    setDraftFemaleStyle(preset.femaleStylePrompt);
  };

  const handleSaveChanges = (andRegenerate: boolean) => {
    const nextParagraphs = draftText
      .split(/\n+/)
      .map((line) => line.trim())
      .filter(Boolean);

    if (nextParagraphs.length === 0) return;

    onUpdateSegment({
      emotionLabel: draftEmotion.trim() || segment.emotionLabel,
      pacingLabel: draftPacing.trim() || segment.pacingLabel,
      stylePrompt: draftStyle.trim() || segment.stylePrompt,
      femaleStylePrompt: draftFemaleStyle.trim() || segment.femaleStylePrompt,
      paragraphs: nextParagraphs,
    });
    setIsEditing(false);

    if (andRegenerate) {
      window.setTimeout(() => onRegenerate(), 40);
    }
  };

  return (
    <article
      id={`segment-${segment.id}`}
      className={`rounded-lg border transition-colors duration-200 p-6 sm:p-8 ${
        isActive
          ? 'border-[#D99B43]/40 bg-[#131318]'
          : 'border-[#F4F1EA]/9 bg-[#0D0D10] hover:border-[#F4F1EA]/16'
      }`}
    >
      {/* Clean unboxed editorial metadata header */}
      <div className="flex flex-col gap-4 border-b border-[#F4F1EA]/10 pb-5 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#A19E95]">
            <span className="tabular-time font-medium text-[#D99B43]">
              {String(segment.order).padStart(2, '0')}
            </span>
            <span aria-hidden="true">·</span>
            <span>{segment.emotionLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{segment.pacingLabel}</span>
            {hasCachedAudio && typeof cachedDuration === 'number' && cachedDuration > 0 && (
              <>
                <span aria-hidden="true">·</span>
                <span className="tabular-time text-[#E4E1DA]">{formatTimecode(cachedDuration)}</span>
              </>
            )}
          </div>

          <h3 className="font-literary mt-2 text-lg font-semibold text-[#F4F1EA] sm:text-xl">
            {segment.title}
          </h3>
        </div>

        {/* Segment Audio Actions */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onPlayOrToggle}
            disabled={isLoading}
            className={`inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99B43] ${
              isActive && isPlaying
                ? 'bg-[#D99B43] text-[#09090B] hover:bg-[#E5AC58]'
                : 'border border-[#D99B43]/45 bg-[#D99B43]/12 text-[#F4F1EA] hover:bg-[#D99B43] hover:text-[#09090B]'
            } disabled:cursor-wait disabled:opacity-70`}
          >
            {isLoading ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : isActive && isPlaying ? (
              <Pause className="h-3.5 w-3.5 fill-current" />
            ) : (
              <Play className="h-3.5 w-3.5 fill-current" />
            )}
            <span>
              {isLoading
                ? 'Đang thu giọng...'
                : isActive && isPlaying
                  ? 'Tạm dừng'
                  : hasCachedAudio
                    ? 'Nghe lại'
                    : 'Nghe đoạn này'}
            </span>
          </button>

          <button
            type="button"
            onClick={handleOpenEditor}
            aria-expanded={isEditing}
            className={`inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-md border px-3 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99B43] ${
              isEditing
                ? 'border-[#F4F1EA]/30 bg-[#1C1C22] text-[#F4F1EA]'
                : 'border-[#F4F1EA]/12 bg-transparent text-[#A19E95] hover:border-[#F4F1EA]/25 hover:text-[#F4F1EA]'
            }`}
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span>Ngữ điệu</span>
          </button>

          {hasCachedAudio && (
            <>
              <button
                type="button"
                onClick={onRegenerate}
                disabled={isLoading}
                title="Tạo lại bản thu mới"
                className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-md border border-[#F4F1EA]/12 px-3 py-2 text-xs font-medium text-[#A19E95] transition-colors duration-150 hover:border-[#F4F1EA]/25 hover:text-[#F4F1EA] disabled:opacity-45 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99B43]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Tạo lại</span>
              </button>

              <button
                type="button"
                onClick={onDownload}
                title="Tải tệp WAV đoạn này"
                className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-md border border-[#F4F1EA]/12 px-3 py-2 text-xs font-medium text-[#A19E95] transition-colors duration-150 hover:border-[#F4F1EA]/25 hover:text-[#F4F1EA] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99B43]"
              >
                <Download className="h-3.5 w-3.5 text-[#D99B43]" />
                <span>WAV</span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* Inline error feedback if synthesis failed */}
      {errorMessage && (
        <div role="alert" className="mt-4 rounded-md border border-[#EF4444]/35 bg-[#EF4444]/10 px-4 py-3 text-xs text-[#FCA5A5]">
          Không thể tạo giọng đọc: {errorMessage}
        </div>
      )}

      {/* Expandable Prosody & Text Direction Drawer */}
      {isEditing && (
        <div className="mt-5 border-b border-[#F4F1EA]/10 pb-6 space-y-4">
          <div>
            <span className="block text-xs font-medium text-[#C8C4BA]">Chọn nhanh sắc thái kể chuyện</span>
            <div className="mt-2 flex flex-wrap gap-2">
              {PROSODY_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handleApplyPreset(preset.id)}
                  className="min-h-[34px] cursor-pointer rounded border border-[#F4F1EA]/14 bg-[#16161B] px-3 py-1.5 text-xs text-[#D6D3CB] transition-colors duration-150 hover:border-[#D99B43]/60 hover:text-[#F4F1EA] whitespace-nowrap"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-[#C8C4BA]">Nhãn sắc thái hiển thị</label>
              <input
                type="text"
                value={draftEmotion}
                onChange={(e) => setDraftEmotion(e.target.value)}
                className="mt-1.5 min-h-[40px] w-full rounded-md border border-[#F4F1EA]/14 bg-[#141418] px-3 py-2 text-xs text-[#F4F1EA] focus:border-[#D99B43] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#C8C4BA]">Nhịp độ kể</label>
              <input
                type="text"
                value={draftPacing}
                onChange={(e) => setDraftPacing(e.target.value)}
                className="mt-1.5 min-h-[40px] w-full rounded-md border border-[#F4F1EA]/14 bg-[#141418] px-3 py-2 text-xs text-[#F4F1EA] focus:border-[#D99B43] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#C8C4BA]">
              Chỉ dẫn ngữ điệu cho giọng đọc (nhấn nhá, khoảng lặng, cảm xúc)
            </label>
            <textarea
              rows={2}
              value={draftStyle}
              onChange={(e) => setDraftStyle(e.target.value)}
              className="mt-1.5 w-full rounded-md border border-[#F4F1EA]/14 bg-[#141418] px-3 py-2 text-xs leading-relaxed text-[#F4F1EA] focus:border-[#D99B43] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#C8C4BA]">
              Nội dung phân đoạn (có thể chỉnh dấu ngắt nghỉ “…” hoặc lời văn)
            </label>
            <textarea
              rows={6}
              value={draftText}
              onChange={(e) => setDraftText(e.target.value)}
              className="font-literary mt-1.5 w-full rounded-md border border-[#F4F1EA]/14 bg-[#141418] px-3.5 py-2.5 text-sm leading-relaxed text-[#F4F1EA] focus:border-[#D99B43] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => handleSaveChanges(true)}
              className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-md bg-[#D99B43] px-4 py-2 text-xs font-semibold text-[#09090B] transition-colors hover:bg-[#E5AC58] whitespace-nowrap"
            >
              <Check className="h-3.5 w-3.5" />
              <span>Lưu &amp; tạo lại giọng đọc</span>
            </button>
            <button
              type="button"
              onClick={() => handleSaveChanges(false)}
              className="min-h-[38px] cursor-pointer rounded-md border border-[#F4F1EA]/16 px-4 py-2 text-xs font-medium text-[#E4E1DA] transition-colors hover:border-[#F4F1EA]/30 whitespace-nowrap"
            >
              Chỉ lưu thay đổi
            </button>
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="min-h-[38px] cursor-pointer px-3 py-2 text-xs font-medium text-[#A19E95] transition-colors hover:text-[#F4F1EA] whitespace-nowrap"
            >
              Hủy
            </button>
          </div>
        </div>
      )}

      {/* Literary Verbatim Prose */}
      <div className="font-literary mt-6 max-w-[68ch] space-y-4 text-[16.5px] leading-[1.88] text-[#E6E2D8]">
        {segment.paragraphs.map((para, index) => {
          const dialogueMatch = para.match(DIALOGUE_REGEX);
          if (dialogueMatch) {
            const speaker = dialogueMatch[1];
            const spoken = dialogueMatch[2];
            const isFemale = speaker.toLowerCase() === 'thục anh';
            return (
              <p key={index} className="pl-3 sm:pl-4 text-[#F4F1EA]">
                <span
                  className={`mr-2 font-sans text-xs font-semibold tracking-wide ${
                    isFemale ? 'text-[#D99B43]' : 'text-[#A19E95]'
                  }`}
                >
                  {speaker}:
                </span>
                <span>{spoken}</span>
              </p>
            );
          }

          return (
            <p key={index} className="text-[#DCD8CE]">
              {para}
            </p>
          );
        })}
      </div>
    </article>
  );
}
