import { Pause, Play, SkipBack, SkipForward, Download, Loader2, Volume2 } from 'lucide-react';
import { formatTimecode } from '../utils/wavUtils';

interface PlayerDockProps {
  segmentLabel: string;
  emotionLabel: string;
  isPlaying: boolean;
  isLoading: boolean;
  hasAudio: boolean;
  currentTime: number;
  duration: number;
  playbackRate: number;
  onTogglePlay: () => void;
  onPrev: () => void;
  onNext: () => void;
  canPrev: boolean;
  canNext: boolean;
  onSeek: (newTime: number) => void;
  onCyclePlaybackRate: () => void;
  onDownloadCurrent: () => void;
}

export function PlayerDock({
  segmentLabel,
  emotionLabel,
  isPlaying,
  isLoading,
  hasAudio,
  currentTime,
  duration,
  playbackRate,
  onTogglePlay,
  onPrev,
  onNext,
  canPrev,
  canNext,
  onSeek,
  onCyclePlaybackRate,
  onDownloadCurrent,
}: PlayerDockProps) {
  const progressPercent = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div
      role="region"
      aria-label="Trình phát truyện audio"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-[#F4F1EA]/12 bg-[#0E0E11]/96 backdrop-blur-md"
    >
      {/* Interactive top scrub hairline */}
      <div className="relative h-1.5 w-full bg-[#1E1E24]">
        <div
          className="h-full bg-[#D99B43] transition-[width] duration-100"
          style={{ width: `${progressPercent}%` }}
        />
        <input
          type="range"
          min={0}
          max={duration > 0 ? duration : 100}
          step={0.1}
          value={Math.min(currentTime, duration || 0)}
          disabled={!hasAudio || duration <= 0}
          onChange={(e) => onSeek(Number(e.target.value))}
          aria-label="Tua thời gian phát"
          className="absolute inset-0 h-full w-full cursor-pointer opacity-0 disabled:cursor-default"
        />
      </div>

      <div className="mx-auto flex h-[64px] max-w-[1380px] items-center justify-between gap-4 px-4 sm:px-8">
        {/* Current Segment Info */}
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <div className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#F4F1EA]/12 bg-[#16161B] text-[#D99B43] sm:flex">
            <Volume2 className="h-4 w-4" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-[#F4F1EA]">{segmentLabel}</p>
            <p className="truncate text-xs text-[#A19E95]">{emotionLabel}</p>
          </div>
        </div>

        {/* Transport Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onPrev}
            disabled={!canPrev}
            aria-label="Phân đoạn trước"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-md text-[#C8C4BA] transition-colors duration-150 hover:bg-[#1B1B21] hover:text-[#F4F1EA] disabled:cursor-not-allowed disabled:opacity-35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99B43]"
          >
            <SkipBack className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onTogglePlay}
            disabled={isLoading}
            aria-label={isPlaying ? 'Tạm dừng' : 'Phát giọng đọc'}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-md bg-[#D99B43] text-[#09090B] transition-colors duration-150 hover:bg-[#E5AC58] disabled:cursor-wait disabled:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F1EA]"
          >
            {isLoading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : isPlaying ? (
              <Pause className="h-4 w-4 fill-current" />
            ) : (
              <Play className="h-4 w-4 fill-current translate-x-[1px]" />
            )}
          </button>

          <button
            type="button"
            onClick={onNext}
            disabled={!canNext}
            aria-label="Phân đoạn tiếp theo"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-md text-[#C8C4BA] transition-colors duration-150 hover:bg-[#1B1B21] hover:text-[#F4F1EA] disabled:cursor-not-allowed disabled:opacity-35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99B43]"
          >
            <SkipForward className="h-4 w-4" />
          </button>
        </div>

        {/* Timecode, Speed, and Download */}
        <div className="hidden items-center gap-4 sm:flex shrink-0">
          <div className="tabular-time text-xs text-[#A19E95] whitespace-nowrap">
            <span className="text-[#F4F1EA]">{formatTimecode(currentTime)}</span>
            <span className="mx-1.5 text-[#52525B]">/</span>
            <span>{formatTimecode(duration)}</span>
          </div>

          <button
            type="button"
            onClick={onCyclePlaybackRate}
            title="Thay đổi tốc độ phát"
            className="tabular-time min-h-[36px] cursor-pointer rounded-md border border-[#F4F1EA]/12 bg-[#141418] px-2.5 py-1 text-xs font-medium text-[#E4E1DA] transition-colors duration-150 hover:border-[#F4F1EA]/25 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99B43]"
          >
            {playbackRate.toFixed(2).replace(/\.00$/, '.0')}x
          </button>

          <button
            type="button"
            onClick={onDownloadCurrent}
            disabled={!hasAudio}
            aria-label="Tải tệp WAV phân đoạn đang phát"
            className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-md border border-[#F4F1EA]/12 bg-[#141418] px-3 py-1.5 text-xs font-medium text-[#E4E1DA] transition-colors duration-150 hover:border-[#F4F1EA]/28 hover:text-[#F4F1EA] disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99B43]"
          >
            <Download className="h-3.5 w-3.5 text-[#D99B43]" />
            <span>Tải WAV</span>
          </button>
        </div>
      </div>
    </div>
  );
}
