import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Download, Loader2, Play, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  INITIAL_STORY_SEGMENTS,
  STORY_CHAPTERS,
  type StorySegment,
} from './data/storyData';
import {
  buildConfigKey,
  type CachedAudioClip,
  type TtsConfig,
} from './types/audio';
import {
  base64ToUint8Array,
  concatenateWavClips,
  createWavObjectUrl,
  triggerBlobDownload,
} from './utils/wavUtils';
import { TopBar } from './components/TopBar';
import { StoryHero } from './components/StoryHero';
import { VoiceStudioPanel } from './components/VoiceStudioPanel';
import { SegmentBlock } from './components/SegmentBlock';
import { CustomStoryWorkspace } from './components/CustomStoryWorkspace';
import { PlayerDock } from './components/PlayerDock';

const PLAYBACK_RATE_CYCLE = [0.85, 0.95, 1.0, 1.15];

export default function App() {
  const [activeWorkspace, setActiveWorkspace] = useState<'story' | 'custom'>('story');
  const [viewAllChapters, setViewAllChapters] = useState(false);
  const [activeChapterId, setActiveChapterId] = useState<string>(STORY_CHAPTERS[0].id);

  // Main story segments (editable prosody & text)
  const [storySegments, setStorySegments] = useState<StorySegment[]>(INITIAL_STORY_SEGMENTS);

  // Custom story workspace state
  const [customTitle, setCustomTitle] = useState('Văn bản tùy chỉnh');
  const [customSegments, setCustomSegments] = useState<StorySegment[]>([]);

  // Voice & prosody studio configuration
  const [ttsConfig, setTtsConfig] = useState<TtsConfig>({
    mode: 'single',
    model: 'gemini-3.8-flash-tts',
    voiceName: 'Charon',
    maleVoice: 'Charon',
    femaleVoice: 'Kore',
    hideSpeakerLabels: true,
    autoAdvance: true,
    playbackRate: 1.0,
  });

  const configKey = useMemo(() => buildConfigKey(ttsConfig), [ttsConfig]);

  // Audio cache keyed by `${segmentId}::${configKey}`
  const [audioCache, setAudioCache] = useState<Record<string, CachedAudioClip>>({});
  const audioCacheRef = useRef<Record<string, CachedAudioClip>>({});
  const inFlightRef = useRef<Map<string, Promise<CachedAudioClip>>>(new Map());

  // Loading & error states per segment
  const [loadingSegmentIds, setLoadingSegmentIds] = useState<Record<string, boolean>>({});
  const [segmentErrors, setSegmentErrors] = useState<Record<string, string>>({});

  // Batch chapter synthesis status
  const [isBatchSynthesizing, setIsBatchSynthesizing] = useState(false);
  const [batchProgressText, setBatchProgressText] = useState<string | null>(null);
  const [globalNotice, setGlobalNotice] = useState<string | null>(null);

  // Active playback state
  const [activeSegmentId, setActiveSegmentId] = useState<string | null>(INITIAL_STORY_SEGMENTS[0].id);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const activeSegmentIdRef = useRef<string | null>(activeSegmentId);
  const ttsConfigRef = useRef<TtsConfig>(ttsConfig);
  const storySegmentsRef = useRef<StorySegment[]>(storySegments);
  const customSegmentsRef = useRef<StorySegment[]>(customSegments);
  const activeWorkspaceRef = useRef<'story' | 'custom'>(activeWorkspace);

  useEffect(() => {
    audioCacheRef.current = audioCache;
  }, [audioCache]);

  useEffect(() => {
    activeSegmentIdRef.current = activeSegmentId;
  }, [activeSegmentId]);

  useEffect(() => {
    ttsConfigRef.current = ttsConfig;
    if (audioRef.current) {
      audioRef.current.playbackRate = ttsConfig.playbackRate;
    }
  }, [ttsConfig]);

  useEffect(() => {
    storySegmentsRef.current = storySegments;
  }, [storySegments]);

  useEffect(() => {
    customSegmentsRef.current = customSegments;
  }, [customSegments]);

  useEffect(() => {
    activeWorkspaceRef.current = activeWorkspace;
  }, [activeWorkspace]);

  // Revoke object URLs on unmount
  useEffect(() => {
    return () => {
      Object.values(audioCacheRef.current).forEach((clip) => {
        URL.revokeObjectURL(clip.objectUrl);
      });
    };
  }, []);

  const getCacheKey = useCallback(
    (segmentId: string, overrideConfigKey?: string) => `${segmentId}::${overrideConfigKey ?? configKey}`,
    [configKey]
  );

  const getSegmentClip = useCallback(
    (segmentId: string): CachedAudioClip | undefined => {
      return audioCache[getCacheKey(segmentId)];
    },
    [audioCache, getCacheKey]
  );

  const activeChapter = useMemo(
    () => STORY_CHAPTERS.find((c) => c.id === activeChapterId) ?? STORY_CHAPTERS[0],
    [activeChapterId]
  );

  const currentWorkspaceSegments = useMemo(
    () => (activeWorkspace === 'custom' && customSegments.length > 0 ? customSegments : storySegments),
    [activeWorkspace, customSegments, storySegments]
  );

  const activeSegment = useMemo(() => {
    const fromStory = storySegments.find((s) => s.id === activeSegmentId);
    if (fromStory) return fromStory;
    const fromCustom = customSegments.find((s) => s.id === activeSegmentId);
    if (fromCustom) return fromCustom;
    return currentWorkspaceSegments[0] ?? null;
  }, [activeSegmentId, storySegments, customSegments, currentWorkspaceSegments]);

  const activeSegmentIndex = useMemo(() => {
    if (!activeSegment) return -1;
    return currentWorkspaceSegments.findIndex((s) => s.id === activeSegment.id);
  }, [activeSegment, currentWorkspaceSegments]);

  const synthesizedStoryCount = useMemo(() => {
    return storySegments.reduce((acc, seg) => (audioCache[getCacheKey(seg.id)] ? acc + 1 : acc), 0);
  }, [storySegments, audioCache, getCacheKey]);

  const getChapterSynthStats = useCallback(
    (chapterId: string) => {
      const segs = storySegments.filter((s) => s.chapterId === chapterId);
      const ready = segs.filter((s) => Boolean(audioCache[getCacheKey(s.id)])).length;
      return { ready, total: segs.length };
    },
    [storySegments, audioCache, getCacheKey]
  );

  // Core TTS synthesis with deduplication
  const synthesizeSegment = useCallback(
    async (segment: StorySegment, forceRegenerate = false): Promise<CachedAudioClip> => {
      const currentCfg = ttsConfigRef.current;
      const key = buildConfigKey(currentCfg);
      const cacheKey = `${segment.id}::${key}`;

      if (!forceRegenerate && audioCacheRef.current[cacheKey]) {
        return audioCacheRef.current[cacheKey];
      }

      if (!forceRegenerate && inFlightRef.current.has(cacheKey)) {
        return inFlightRef.current.get(cacheKey)!;
      }

      setLoadingSegmentIds((prev) => ({ ...prev, [segment.id]: true }));
      setSegmentErrors((prev) => {
        if (!prev[segment.id]) return prev;
        const next = { ...prev };
        delete next[segment.id];
        return next;
      });

      const task = (async () => {
        try {
          const response = await fetch('/api/tts/segment', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              paragraphs: segment.paragraphs,
              mode: currentCfg.mode,
              model: currentCfg.model,
              voiceName: currentCfg.voiceName,
              maleVoice: currentCfg.maleVoice,
              femaleVoice: currentCfg.femaleVoice,
              stylePrompt: segment.stylePrompt,
              femaleStylePrompt: segment.femaleStylePrompt,
              hideSpeakerLabels: currentCfg.hideSpeakerLabels,
            }),
          });

          const data = (await response.json()) as {
            audioBase64?: string;
            durationSeconds?: number;
            error?: string;
          };

          if (!response.ok || !data.audioBase64) {
            throw new Error(data.error || 'Không thể tạo giọng đọc cho phân đoạn này.');
          }

          const objectUrl = createWavObjectUrl(data.audioBase64);
          const clip: CachedAudioClip = {
            audioBase64: data.audioBase64,
            objectUrl,
            durationSeconds: data.durationSeconds ?? 0,
            configKey: key,
          };

          setAudioCache((prev) => {
            const old = prev[cacheKey];
            if (old) {
              URL.revokeObjectURL(old.objectUrl);
            }
            const next = { ...prev, [cacheKey]: clip };
            audioCacheRef.current = next;
            return next;
          });

          return clip;
        } catch (err) {
          const message = err instanceof Error ? err.message : 'Lỗi kết nối máy chủ giọng đọc.';
          setSegmentErrors((prev) => ({ ...prev, [segment.id]: message }));
          throw err;
        } finally {
          inFlightRef.current.delete(cacheKey);
          setLoadingSegmentIds((prev) => ({ ...prev, [segment.id]: false }));
        }
      })();

      inFlightRef.current.set(cacheKey, task);
      return task;
    },
    []
  );

  // Silent lookahead prefetch for the next segment
  const prefetchNextSegment = useCallback(
    (currentSegment: StorySegment) => {
      if (!ttsConfigRef.current.autoAdvance) return;
      const list =
        currentSegment.chapterId === 'custom'
          ? customSegmentsRef.current
          : storySegmentsRef.current;
      const idx = list.findIndex((s) => s.id === currentSegment.id);
      if (idx === -1 || idx + 1 >= list.length) return;

      const nextSeg = list[idx + 1];
      const key = buildConfigKey(ttsConfigRef.current);
      const cacheKey = `${nextSeg.id}::${key}`;
      if (audioCacheRef.current[cacheKey] || inFlightRef.current.has(cacheKey)) return;

      synthesizeSegment(nextSeg, false).catch(() => {
        // Silent lookahead failure; user will see error only if they play that segment directly
      });
    },
    [synthesizeSegment]
  );

  const playSegment = useCallback(
    async (segment: StorySegment, forceRegenerate = false) => {
      setGlobalNotice(null);
      setActiveSegmentId(segment.id);
      if (segment.chapterId !== 'custom') {
        setActiveChapterId(segment.chapterId);
      }

      try {
        const clip = await synthesizeSegment(segment, forceRegenerate);
        const audio = audioRef.current;
        if (!audio) return;

        // Abort if user switched to another segment while this one was synthesizing
        if (activeSegmentIdRef.current !== segment.id) return;

        if (audio.src !== clip.objectUrl) {
          audio.src = clip.objectUrl;
          audio.load();
        }
        audio.playbackRate = ttsConfigRef.current.playbackRate;
        setDuration(clip.durationSeconds || audio.duration || 0);
        setCurrentTime(0);
        audio.currentTime = 0;

        await audio.play();
        setIsPlaying(true);

        // Prefetch following segment seamlessly
        prefetchNextSegment(segment);
      } catch {
        setIsPlaying(false);
      }
    },
    [synthesizeSegment, prefetchNextSegment]
  );

  const handleTogglePlaySegment = useCallback(
    async (segment: StorySegment) => {
      const audio = audioRef.current;
      const currentKey = buildConfigKey(ttsConfigRef.current);
      const clip = audioCacheRef.current[`${segment.id}::${currentKey}`];

      if (activeSegmentId === segment.id && audio && clip && audio.src === clip.objectUrl) {
        if (isPlaying) {
          audio.pause();
          setIsPlaying(false);
        } else {
          audio.playbackRate = ttsConfigRef.current.playbackRate;
          await audio.play();
          setIsPlaying(true);
        }
        return;
      }

      await playSegment(segment, false);
    },
    [activeSegmentId, isPlaying, playSegment]
  );

  // Audio element event bindings
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => setCurrentTime(audio.currentTime);
    const handleLoadedMetadata = () => {
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        setDuration(audio.duration);
      }
    };
    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    const handleEnded = () => {
      setIsPlaying(false);
      if (!ttsConfigRef.current.autoAdvance) return;

      const currentId = activeSegmentIdRef.current;
      if (!currentId) return;

      const inCustom = customSegmentsRef.current.some((s) => s.id === currentId);
      const list = inCustom ? customSegmentsRef.current : storySegmentsRef.current;
      const idx = list.findIndex((s) => s.id === currentId);
      if (idx !== -1 && idx + 1 < list.length) {
        const nextSeg = list[idx + 1];
        void playSegment(nextSeg, false);
        window.setTimeout(() => {
          document.getElementById(`segment-${nextSeg.id}`)?.scrollIntoView({
            behavior: 'smooth',
            block: 'center',
          });
        }, 120);
      }
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [playSegment]);

  // Handlers for updating config, segments, downloads, and navigation
  const handleUpdateConfig = useCallback((partial: Partial<TtsConfig>) => {
    setTtsConfig((prev) => ({ ...prev, ...partial }));
  }, []);

  const handleUpdateStorySegment = useCallback(
    (
      segmentId: string,
      updated: Pick<StorySegment, 'emotionLabel' | 'pacingLabel' | 'stylePrompt' | 'femaleStylePrompt' | 'paragraphs'>
    ) => {
      setStorySegments((prev) =>
        prev.map((seg) => (seg.id === segmentId ? { ...seg, ...updated } : seg))
      );
      // Invalidate cached audio for this segment so new text/prosody is synthesized cleanly
      setAudioCache((prev) => {
        const next = { ...prev };
        Object.keys(next).forEach((k) => {
          if (k.startsWith(`${segmentId}::`)) {
            URL.revokeObjectURL(next[k].objectUrl);
            delete next[k];
          }
        });
        audioCacheRef.current = next;
        return next;
      });
    },
    []
  );

  const handleUpdateCustomSegment = useCallback(
    (
      segmentId: string,
      updated: Pick<StorySegment, 'emotionLabel' | 'pacingLabel' | 'stylePrompt' | 'femaleStylePrompt' | 'paragraphs'>
    ) => {
      setCustomSegments((prev) =>
        prev.map((seg) => (seg.id === segmentId ? { ...seg, ...updated } : seg))
      );
      setAudioCache((prev) => {
        const next = { ...prev };
        Object.keys(next).forEach((k) => {
          if (k.startsWith(`${segmentId}::`)) {
            URL.revokeObjectURL(next[k].objectUrl);
            delete next[k];
          }
        });
        audioCacheRef.current = next;
        return next;
      });
    },
    []
  );

  const handleDownloadSegment = useCallback(
    (segment: StorySegment) => {
      const clip = getSegmentClip(segment.id);
      if (!clip) return;
      const bytes = base64ToUint8Array(clip.audioBase64);
      const blob = new Blob([bytes], { type: 'audio/wav' });
      const safeSlug = `doan-${String(segment.order).padStart(2, '0')}`;
      triggerBlobDownload(blob, `thanh-am-ben-da-${safeSlug}.wav`);
    },
    [getSegmentClip]
  );

  const handleSynthesizeAndDownloadSegments = useCallback(
    async (segments: StorySegment[], filename: string) => {
      if (segments.length === 0 || isBatchSynthesizing) return;

      setIsBatchSynthesizing(true);
      setGlobalNotice(null);

      try {
        const clipsBase64: string[] = [];
        for (let i = 0; i < segments.length; i++) {
          const seg = segments[i];
          setBatchProgressText(`Đang tạo đoạn ${i + 1}/${segments.length}...`);
          const clip = await synthesizeSegment(seg, false);
          clipsBase64.push(clip.audioBase64);
        }

        setBatchProgressText('Đang ghép tệp WAV...');
        const mergedBlob = concatenateWavClips(clipsBase64, 480);
        triggerBlobDownload(mergedBlob, filename);
        setGlobalNotice(`Đã tạo và tải xuống tệp âm thanh hoàn chỉnh (${segments.length} phân đoạn).`);
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Quá trình tạo âm thanh hàng loạt bị gián đoạn.';
        setGlobalNotice(message);
      } finally {
        setIsBatchSynthesizing(false);
        setBatchProgressText(null);
      }
    },
    [isBatchSynthesizing, synthesizeSegment]
  );

  const handleDownloadAllSynthesized = useCallback(() => {
    const readyClips = storySegments
      .map((seg) => getSegmentClip(seg.id)?.audioBase64)
      .filter((b64): b64 is string => Boolean(b64));

    if (readyClips.length === 0) return;
    const mergedBlob = concatenateWavClips(readyClips, 480);
    triggerBlobDownload(mergedBlob, `loi-hua-ben-da-long-hai-${readyClips.length}-doan.wav`);
  }, [storySegments, getSegmentClip]);

  const handleSelectChapter = useCallback((chapterId: string) => {
    setActiveWorkspace('story');
    setActiveChapterId(chapterId);
    const el = document.getElementById('ban-thao');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleJumpToSection = useCallback((sectionId: string) => {
    window.setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 30);
  }, []);

  const handlePrimaryPlayToggle = useCallback(() => {
    const target = activeSegment ?? storySegments[0];
    if (!target) return;
    void handleTogglePlaySegment(target);
  }, [activeSegment, storySegments, handleTogglePlaySegment]);

  const handlePrevSegment = useCallback(() => {
    if (activeSegmentIndex <= 0) return;
    const prevSeg = currentWorkspaceSegments[activeSegmentIndex - 1];
    if (prevSeg) {
      void playSegment(prevSeg, false);
    }
  }, [activeSegmentIndex, currentWorkspaceSegments, playSegment]);

  const handleNextSegment = useCallback(() => {
    if (activeSegmentIndex === -1 || activeSegmentIndex + 1 >= currentWorkspaceSegments.length) return;
    const nextSeg = currentWorkspaceSegments[activeSegmentIndex + 1];
    if (nextSeg) {
      void playSegment(nextSeg, false);
    }
  }, [activeSegmentIndex, currentWorkspaceSegments, playSegment]);

  const handleSeek = useCallback((newTime: number) => {
    if (!audioRef.current) return;
    audioRef.current.currentTime = newTime;
    setCurrentTime(newTime);
  }, []);

  const handleCyclePlaybackRate = useCallback(() => {
    setTtsConfig((prev) => {
      const idx = PLAYBACK_RATES_INDEX(prev.playbackRate);
      const nextRate = PLAYBACK_RATE_CYCLE[(idx + 1) % PLAYBACK_RATE_CYCLE.length];
      return { ...prev, playbackRate: nextRate };
    });
  }, []);

  const visibleChapters = useMemo(
    () => (viewAllChapters ? STORY_CHAPTERS : [activeChapter]),
    [viewAllChapters, activeChapter]
  );

  const activeChapterIndex = STORY_CHAPTERS.findIndex((c) => c.id === activeChapter.id);
  const activeClip = activeSegment ? getSegmentClip(activeSegment.id) : undefined;
  const isActiveSegmentLoading = activeSegment ? Boolean(loadingSegmentIds[activeSegment.id]) : false;

  return (
    <div className="min-h-screen bg-[#09090B] pb-24 text-[#F4F1EA]">
      <audio ref={audioRef} preload="auto" />

      <TopBar
        activeWorkspace={activeWorkspace}
        onSelectWorkspace={setActiveWorkspace}
        onJumpToSection={handleJumpToSection}
        isPlaying={isPlaying}
        isLoadingActive={isActiveSegmentLoading}
        onPrimaryPlayToggle={handlePrimaryPlayToggle}
      />

      {activeWorkspace === 'story' && (
        <StoryHero
          chapter={activeChapter}
          totalChapters={STORY_CHAPTERS.length}
          totalSegments={storySegments.length}
          synthesizedCount={synthesizedStoryCount}
          isBatchSynthesizing={isBatchSynthesizing}
          batchProgressText={batchProgressText}
          onStartListeningChapter={() => {
            const firstSeg = storySegments.find((s) => s.chapterId === activeChapter.id);
            if (firstSeg) {
              void playSegment(firstSeg, false);
              handleJumpToSection(`segment-${firstSeg.id}`);
            }
          }}
          onSynthesizeAndDownloadChapter={() => {
            const segs = storySegments.filter((s) => s.chapterId === activeChapter.id);
            void handleSynthesizeAndDownloadSegments(segs, `loi-hua-ben-da-${activeChapter.id}.wav`);
          }}
          onDownloadAllSynthesized={handleDownloadAllSynthesized}
        />
      )}

      <main className="mx-auto max-w-[1380px] px-5 pt-10 pb-16 sm:px-8 lg:pt-12">
        {globalNotice && (
          <div className="mb-8 flex items-center justify-between gap-4 rounded-md border border-[#D99B43]/35 bg-[#141418] px-4 py-3 text-xs text-[#F4F1EA]">
            <span>{globalNotice}</span>
            <button
              type="button"
              onClick={() => setGlobalNotice(null)}
              className="cursor-pointer text-[#A19E95] hover:text-[#F4F1EA]"
            >
              Đóng
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Rail: Chapters & Voice Studio Controls */}
          <div className="lg:col-span-4 xl:col-span-3">
            <VoiceStudioPanel
              chapters={STORY_CHAPTERS}
              activeChapterId={activeChapterId}
              onSelectChapter={handleSelectChapter}
              getChapterSynthStats={getChapterSynthStats}
              ttsConfig={ttsConfig}
              onUpdateConfig={handleUpdateConfig}
              showChapterList={activeWorkspace === 'story'}
            />
          </div>

          {/* Right Main Editorial Column */}
          <div className="lg:col-span-8 xl:col-span-9">
            {activeWorkspace === 'story' ? (
              <section id="ban-thao" aria-label="Bản thảo truyện kể">
                {/* Workspace view switcher */}
                <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#F4F1EA]/12 pb-5">
                  <div className="flex items-center gap-1 rounded-md border border-[#F4F1EA]/10 bg-[#141418] p-1">
                    <button
                      type="button"
                      onClick={() => setViewAllChapters(false)}
                      className={`min-h-[36px] cursor-pointer rounded px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                        !viewAllChapters
                          ? 'bg-[#26262D] text-[#F4F1EA]'
                          : 'text-[#A19E95] hover:text-[#F4F1EA]'
                      }`}
                    >
                      Đọc theo từng hồi
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewAllChapters(true)}
                      className={`min-h-[36px] cursor-pointer rounded px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                        viewAllChapters
                          ? 'bg-[#26262D] text-[#F4F1EA]'
                          : 'text-[#A19E95] hover:text-[#F4F1EA]'
                      }`}
                    >
                      Toàn văn 7 hồi
                    </button>
                  </div>

                  <p className="text-xs text-[#A19E95]">
                    {ttsConfig.mode === 'drama'
                      ? `Đang chọn Kịch 2 giọng · Nam (${ttsConfig.maleVoice}) & Thục Anh (${ttsConfig.femaleVoice})`
                      : `Đang chọn Đơn vai · Giọng ${ttsConfig.voiceName}`}
                  </p>
                </div>

                {/* Chapters & Segments */}
                <div className="space-y-14">
                  {visibleChapters.map((chapter) => {
                    const chapterSegments = storySegments.filter((s) => s.chapterId === chapter.id);
                    return (
                      <div key={chapter.id} className="space-y-6">
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                          <div>
                            <p className="text-xs font-medium text-[#D99B43]">
                              Hồi {chapter.roman} · {chapterSegments.length} phân đoạn
                            </p>
                            <h2 className="font-literary mt-1.5 text-2xl font-semibold text-[#F4F1EA] sm:text-3xl">
                              {chapter.title}
                            </h2>
                            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#A19E95]">
                              {chapter.moodSummary}
                            </p>
                          </div>

                          <div className="flex flex-wrap items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => {
                                if (chapterSegments[0]) {
                                  void playSegment(chapterSegments[0], false);
                                }
                              }}
                              className="inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded-md border border-[#D99B43]/45 bg-[#D99B43]/12 px-3.5 py-2 text-xs font-semibold text-[#F4F1EA] transition-colors hover:bg-[#D99B43] hover:text-[#09090B] whitespace-nowrap"
                            >
                              <Play className="h-3.5 w-3.5 fill-current" />
                              <span>Nghe cả hồi</span>
                            </button>

                            <button
                              type="button"
                              disabled={isBatchSynthesizing}
                              onClick={() =>
                                void handleSynthesizeAndDownloadSegments(
                                  chapterSegments,
                                  `loi-hua-ben-da-${chapter.id}.wav`
                                )
                              }
                              className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-md border border-[#F4F1EA]/14 bg-[#141418] px-3.5 py-2 text-xs font-medium text-[#E4E1DA] transition-colors hover:border-[#F4F1EA]/30 disabled:opacity-55 whitespace-nowrap"
                            >
                              {isBatchSynthesizing ? (
                                <Loader2 className="h-3.5 w-3.5 animate-spin text-[#D99B43]" />
                              ) : (
                                <Download className="h-3.5 w-3.5 text-[#D99B43]" />
                              )}
                              <span>Tải WAV hồi này</span>
                            </button>
                          </div>
                        </div>

                        <div className="space-y-5">
                          {chapterSegments.map((segment) => {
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
                                onPlayOrToggle={() => void handleTogglePlaySegment(segment)}
                                onRegenerate={() => void playSegment(segment, true)}
                                onDownload={() => handleDownloadSegment(segment)}
                                onUpdateSegment={(updated) => handleUpdateStorySegment(segment.id, updated)}
                              />
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Next / Previous Chapter Footer Navigation */}
                {!viewAllChapters && (
                  <div className="mt-12 flex items-center justify-between gap-4 border-t border-[#F4F1EA]/12 pt-8">
                    {activeChapterIndex > 0 ? (
                      <button
                        type="button"
                        onClick={() => handleSelectChapter(STORY_CHAPTERS[activeChapterIndex - 1].id)}
                        className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 text-sm font-medium text-[#C8C4BA] transition-colors hover:text-[#F4F1EA]"
                      >
                        <ChevronLeft className="h-4 w-4 text-[#D99B43]" />
                        <span>
                          Hồi {STORY_CHAPTERS[activeChapterIndex - 1].roman}:{' '}
                          {STORY_CHAPTERS[activeChapterIndex - 1].title}
                        </span>
                      </button>
                    ) : (
                      <div />
                    )}

                    {activeChapterIndex < STORY_CHAPTERS.length - 1 && (
                      <button
                        type="button"
                        onClick={() => handleSelectChapter(STORY_CHAPTERS[activeChapterIndex + 1].id)}
                        className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 text-sm font-medium text-[#F4F1EA] transition-colors hover:text-[#D99B43]"
                      >
                        <span>
                          Hồi {STORY_CHAPTERS[activeChapterIndex + 1].roman}:{' '}
                          {STORY_CHAPTERS[activeChapterIndex + 1].title}
                        </span>
                        <ChevronRight className="h-4 w-4 text-[#D99B43]" />
                      </button>
                    )}
                  </div>
                )}
              </section>
            ) : (
              <CustomStoryWorkspace
                customTitle={customTitle}
                customSegments={customSegments}
                activeSegmentId={activeSegmentId}
                isPlaying={isPlaying}
                loadingSegmentIds={loadingSegmentIds}
                segmentErrors={segmentErrors}
                getSegmentClip={getSegmentClip}
                isBatchSynthesizing={isBatchSynthesizing}
                batchProgressText={batchProgressText}
                onSegmentsDirected={(title, segs) => {
                  setCustomTitle(title);
                  setCustomSegments(segs);
                  if (segs[0]) {
                    setActiveSegmentId(segs[0].id);
                  }
                }}
                onPlayOrToggleSegment={(seg) => void handleTogglePlaySegment(seg)}
                onRegenerateSegment={(seg) => void playSegment(seg, true)}
                onDownloadSegment={handleDownloadSegment}
                onUpdateSegment={handleUpdateCustomSegment}
                onSynthesizeAndDownloadAllCustom={() =>
                  void handleSynthesizeAndDownloadSegments(customSegments, 'truyen-tuy-chinh.wav')
                }
                onStartListeningCustom={() => {
                  if (customSegments[0]) {
                    void playSegment(customSegments[0], false);
                  }
                }}
              />
            )}
          </div>
        </div>
      </main>

      <PlayerDock
        segmentLabel={
          activeSegment
            ? `${String(activeSegment.order).padStart(2, '0')} · ${activeSegment.title}`
            : 'Chưa chọn phân đoạn'
        }
        emotionLabel={
          activeSegment
            ? `${activeSegment.emotionLabel} · ${activeSegment.pacingLabel}`
            : 'Chọn một phân đoạn để bắt đầu nghe'
        }
        isPlaying={isPlaying}
        isLoading={isActiveSegmentLoading}
        hasAudio={Boolean(activeClip)}
        currentTime={currentTime}
        duration={duration || activeClip?.durationSeconds || 0}
        playbackRate={ttsConfig.playbackRate}
        onTogglePlay={handlePrimaryPlayToggle}
        onPrev={handlePrevSegment}
        onNext={handleNextSegment}
        canPrev={activeSegmentIndex > 0}
        canNext={activeSegmentIndex !== -1 && activeSegmentIndex + 1 < currentWorkspaceSegments.length}
        onSeek={handleSeek}
        onCyclePlaybackRate={handleCyclePlaybackRate}
        onDownloadCurrent={() => {
          if (activeSegment && activeClip) {
            handleDownloadSegment(activeSegment);
          }
        }}
      />
    </div>
  );
}

function PLAYBACK_RATES_INDEX(rate: number): number {
  const idx = PLAYBACK_RATE_CYCLE.findIndex((r) => Math.abs(r - rate) < 0.01);
  return idx === -1 ? 2 : idx;
}
