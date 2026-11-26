import { VOICE_OPTIONS, type StoryChapter } from '../data/storyData';
import type { TtsConfig, VoiceId } from '../types/audio';

interface VoiceStudioPanelProps {
  chapters: StoryChapter[];
  activeChapterId: string;
  onSelectChapter: (chapterId: string) => void;
  getChapterSynthStats: (chapterId: string) => { ready: number; total: number };
  ttsConfig: TtsConfig;
  onUpdateConfig: (partial: Partial<TtsConfig>) => void;
  showChapterList: boolean;
}

const PLAYBACK_RATES = [0.85, 0.95, 1.0, 1.15];

export function VoiceStudioPanel({
  chapters,
  activeChapterId,
  onSelectChapter,
  getChapterSynthStats,
  ttsConfig,
  onUpdateConfig,
  showChapterList,
}: VoiceStudioPanelProps) {
  const maleVoices = VOICE_OPTIONS.filter((v) => v.role === 'male');
  const femaleVoices = VOICE_OPTIONS.filter((v) => v.role === 'female');
  const activeVoiceInfo = VOICE_OPTIONS.find((v) => v.id === ttsConfig.voiceName);

  return (
    <aside className="space-y-10 lg:sticky lg:top-24 lg:self-start">
      {showChapterList && (
        <section id="danh-sach-hoi" aria-label="Mục lục bảy hồi">
          <div className="flex items-baseline justify-between border-b border-[#F4F1EA]/12 pb-3">
            <h2 className="text-sm font-semibold text-[#F4F1EA]">Mục lục 7 hồi</h2>
            <span className="tabular-time text-xs text-[#A19E95]">22 phân đoạn</span>
          </div>

          <ol className="mt-2 divide-y divide-[#F4F1EA]/8">
            {chapters.map((chapter) => {
              const isActive = chapter.id === activeChapterId;
              const stats = getChapterSynthStats(chapter.id);
              return (
                <li key={chapter.id}>
                  <button
                    type="button"
                    onClick={() => onSelectChapter(chapter.id)}
                    className={`group flex w-full cursor-pointer items-start justify-between gap-3 py-3 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99B43] ${
                      isActive ? 'text-[#F4F1EA]' : 'text-[#A19E95] hover:text-[#E4E1DA]'
                    }`}
                  >
                    <div className="flex min-w-0 items-baseline gap-3">
                      <span
                        className={`tabular-time text-xs font-medium shrink-0 ${
                          isActive ? 'text-[#D99B43]' : 'text-[#71717A] group-hover:text-[#A19E95]'
                        }`}
                      >
                        {chapter.numberLabel}.
                      </span>
                      <div className="min-w-0">
                        <p className={`truncate text-sm ${isActive ? 'font-semibold text-[#F4F1EA]' : 'font-medium'}`}>
                          {chapter.title}
                        </p>
                        <p className="mt-0.5 line-clamp-1 text-xs text-[#8C8980]">{chapter.subtitle}</p>
                      </div>
                    </div>

                    <span
                      className={`tabular-time text-xs shrink-0 pt-0.5 ${
                        stats.ready === stats.total && stats.total > 0 ? 'text-[#D99B43]' : 'text-[#71717A]'
                      }`}
                    >
                      {stats.ready}/{stats.total}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </section>
      )}

      {/* Voice & Storytelling Studio Controls */}
      <section id="phong-thu-giong" aria-label="Phòng thu giọng đọc" className="border-t border-[#F4F1EA]/12 pt-8">
        <div className="pb-4">
          <h2 className="text-sm font-semibold text-[#F4F1EA]">Phòng thu giọng đọc</h2>
          <p className="mt-1 text-xs leading-relaxed text-[#A19E95]">
            Điều chỉnh phong cách kể chuyện và giọng đọc trước khi phát hoặc tạo tệp WAV.
          </p>
        </div>

        <div className="space-y-6">
          {/* Narration Mode Segmented Control */}
          <div>
            <span className="block text-xs font-medium text-[#C8C4BA]">Chế độ diễn đọc</span>
            <div className="mt-2 grid grid-cols-2 gap-1 rounded-md bg-[#141418] p-1 border border-[#F4F1EA]/10">
              <button
                type="button"
                onClick={() => onUpdateConfig({ mode: 'single' })}
                className={`min-h-[38px] cursor-pointer rounded px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99B43] ${
                  ttsConfig.mode === 'single'
                    ? 'bg-[#D99B43] text-[#09090B] font-semibold'
                    : 'text-[#A19E95] hover:text-[#F4F1EA]'
                }`}
              >
                Đơn vai kể chuyện
              </button>
              <button
                type="button"
                onClick={() => onUpdateConfig({ mode: 'drama' })}
                className={`min-h-[38px] cursor-pointer rounded px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99B43] ${
                  ttsConfig.mode === 'drama'
                    ? 'bg-[#D99B43] text-[#09090B] font-semibold'
                    : 'text-[#A19E95] hover:text-[#F4F1EA]'
                }`}
              >
                Kịch 2 giọng
              </button>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[#8C8980]">
              {ttsConfig.mode === 'single'
                ? 'Một giọng kể duy nhất tự động chuyển sắc thái theo từng hồi và câu thoại.'
                : 'Tách riêng giọng Người kể / Nam và giọng nữ Thục Anh như kịch truyền thanh đêm khuya.'}
            </p>
          </div>

          {/* Model Engine Choice (for single mode) */}
          {ttsConfig.mode === 'single' && (
            <div>
              <span className="block text-xs font-medium text-[#C8C4BA]">Độ nhấn nhá ngữ điệu</span>
              <div className="mt-2 grid grid-cols-2 gap-1 rounded-md bg-[#141418] p-1 border border-[#F4F1EA]/10">
                <button
                  type="button"
                  onClick={() => onUpdateConfig({ model: 'gemini-3.8-flash-tts' })}
                  className={`min-h-[38px] cursor-pointer rounded px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99B43] ${
                    ttsConfig.model === 'gemini-3.8-flash-tts'
                      ? 'bg-[#26262D] text-[#F4F1EA]'
                      : 'text-[#A19E95] hover:text-[#F4F1EA]'
                  }`}
                >
                  Diễn cảm sâu
                </button>
                <button
                  type="button"
                  onClick={() => onUpdateConfig({ model: 'gemini-3.8-flash-lite-tts' })}
                  className={`min-h-[38px] cursor-pointer rounded px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99B43] ${
                    ttsConfig.model === 'gemini-3.8-flash-lite-tts'
                      ? 'bg-[#26262D] text-[#F4F1EA]'
                      : 'text-[#A19E95] hover:text-[#F4F1EA]'
                  }`}
                >
                  Phản hồi nhanh
                </button>
              </div>
            </div>
          )}

          {/* Voice Selectors */}
          {ttsConfig.mode === 'single' ? (
            <div>
              <label htmlFor="single-voice-select" className="block text-xs font-medium text-[#C8C4BA]">
                Giọng người kể chuyện
              </label>
              <select
                id="single-voice-select"
                value={ttsConfig.voiceName}
                onChange={(e) => onUpdateConfig({ voiceName: e.target.value as VoiceId })}
                className="mt-2 min-h-[42px] w-full cursor-pointer rounded-md border border-[#F4F1EA]/14 bg-[#141418] px-3 py-2 text-sm text-[#F4F1EA] focus:border-[#D99B43] focus:outline-none"
              >
                {VOICE_OPTIONS.map((voice) => (
                  <option key={voice.id} value={voice.id} className="bg-[#141418] text-[#F4F1EA]">
                    {voice.name}
                  </option>
                ))}
              </select>
              {activeVoiceInfo && (
                <p className="mt-2 text-xs leading-relaxed text-[#8C8980]">{activeVoiceInfo.description}</p>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <label htmlFor="male-voice-select" className="block text-xs font-medium text-[#C8C4BA]">
                  Giọng Người kể &amp; nhân vật nam
                </label>
                <select
                  id="male-voice-select"
                  value={ttsConfig.maleVoice}
                  onChange={(e) =>
                    onUpdateConfig({ maleVoice: e.target.value as 'Charon' | 'Fenrir' | 'Puck' })
                  }
                  className="mt-2 min-h-[42px] w-full cursor-pointer rounded-md border border-[#F4F1EA]/14 bg-[#141418] px-3 py-2 text-sm text-[#F4F1EA] focus:border-[#D99B43] focus:outline-none"
                >
                  {maleVoices.map((voice) => (
                    <option key={voice.id} value={voice.id} className="bg-[#141418] text-[#F4F1EA]">
                      {voice.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="female-voice-select" className="block text-xs font-medium text-[#C8C4BA]">
                  Giọng nhân vật nữ (Thục Anh)
                </label>
                <select
                  id="female-voice-select"
                  value={ttsConfig.femaleVoice}
                  onChange={(e) =>
                    onUpdateConfig({ femaleVoice: e.target.value as 'Kore' | 'Zephyr' })
                  }
                  className="mt-2 min-h-[42px] w-full cursor-pointer rounded-md border border-[#F4F1EA]/14 bg-[#141418] px-3 py-2 text-sm text-[#F4F1EA] focus:border-[#D99B43] focus:outline-none"
                >
                  {femaleVoices.map((voice) => (
                    <option key={voice.id} value={voice.id} className="bg-[#141418] text-[#F4F1EA]">
                      {voice.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {/* Playback Speed */}
          <div>
            <span className="block text-xs font-medium text-[#C8C4BA]">Tốc độ nghe</span>
            <div className="mt-2 grid grid-cols-4 gap-1.5">
              {PLAYBACK_RATES.map((rate) => (
                <button
                  key={rate}
                  type="button"
                  onClick={() => onUpdateConfig({ playbackRate: rate })}
                  className={`tabular-time min-h-[36px] cursor-pointer rounded border text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99B43] ${
                    ttsConfig.playbackRate === rate
                      ? 'border-[#D99B43]/60 bg-[#D99B43]/15 text-[#F4F1EA]'
                      : 'border-[#F4F1EA]/12 bg-[#141418] text-[#A19E95] hover:text-[#F4F1EA]'
                  }`}
                >
                  {rate.toFixed(2).replace(/\.00$/, '.0')}x
                </button>
              ))}
            </div>
          </div>

          {/* Natural Storytelling Options */}
          <div className="space-y-3 border-t border-[#F4F1EA]/10 pt-5">
            <label className="flex cursor-pointer items-start gap-3 text-xs text-[#C8C4BA]">
              <input
                type="checkbox"
                checked={ttsConfig.hideSpeakerLabels}
                onChange={(e) => onUpdateConfig({ hideSpeakerLabels: e.target.checked })}
                className="mt-0.5 h-4 w-4 cursor-pointer accent-[#D99B43]"
              />
              <span className="leading-relaxed">
                Ẩn tên nhân vật trước lời thoại khi đọc <span className="text-[#8C8980]">(đọc tự nhiên thay vì đọc “Dũng:”)</span>
              </span>
            </label>

            <label className="flex cursor-pointer items-start gap-3 text-xs text-[#C8C4BA]">
              <input
                type="checkbox"
                checked={ttsConfig.autoAdvance}
                onChange={(e) => onUpdateConfig({ autoAdvance: e.target.checked })}
                className="mt-0.5 h-4 w-4 cursor-pointer accent-[#D99B43]"
              />
              <span className="leading-relaxed">
                Tự động chuyển phân đoạn tiếp theo &amp; nạp trước âm thanh
              </span>
            </label>
          </div>
        </div>
      </section>
    </aside>
  );
}
