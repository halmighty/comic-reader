export type NarrationMode = 'single' | 'drama';
export type TtsModelId = 'gemini-3.8-flash-tts' | 'gemini-3.8-flash-lite-tts';
export type VoiceId = 'Charon' | 'Fenrir' | 'Puck' | 'Kore' | 'Zephyr';

export interface TtsConfig {
  mode: NarrationMode;
  model: TtsModelId;
  voiceName: VoiceId;
  maleVoice: 'Charon' | 'Fenrir' | 'Puck';
  femaleVoice: 'Kore' | 'Zephyr';
  hideSpeakerLabels: boolean;
  autoAdvance: boolean;
  playbackRate: number;
}

export interface CachedAudioClip {
  audioBase64: string;
  objectUrl: string;
  durationSeconds: number;
  configKey: string;
}

export function buildConfigKey(config: TtsConfig): string {
  if (config.mode === 'drama') {
    return `drama:${config.maleVoice}:${config.femaleVoice}:${config.hideSpeakerLabels ? 'clean' : 'raw'}`;
  }
  return `single:${config.model}:${config.voiceName}:${config.hideSpeakerLabels ? 'clean' : 'raw'}`;
}
