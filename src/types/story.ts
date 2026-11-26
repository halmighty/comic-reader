export type VoiceName = 'Charon' | 'Fenrir' | 'Puck' | 'Kore' | 'Zephyr';

export type NarrationMode = 'single' | 'drama';

export type TtsModelId = 'gemini-3.8-flash-tts' | 'gemini-3.8-flash-lite-tts';

export interface VoiceOption {
  id: VoiceName;
  name: string;
  gender: 'male' | 'female';
  character: string;
}

export interface ProsodyPreset {
  id: string;
  label: string;
  emotionLabel: string;
  pacingLabel: string;
  stylePrompt: string;
}

export interface StorySegment {
  id: string;
  chapterId: string;
  indexInStory: number;
  title: string;
  emotionLabel: string;
  pacingLabel: string;
  stylePrompt: string;
  paragraphs: string[];
}

export interface StoryChapter {
  id: string;
  roman: string;
  index: number;
  title: string;
  subtitle: string;
  moodSummary: string;
  artworkUrl: string;
  artworkAlt: string;
  artworkCaption: string;
}

export interface GeneratedAudioEntry {
  segmentId: string;
  audioBase64: string;
  blobUrl: string;
  durationSeconds: number;
  configKey: string;
  usedMode: NarrationMode;
  usedModel: string;
}

export interface DramaTurn {
  speaker: 'Narrator' | 'ThucAnh';
  text: string;
  style?: string;
}
