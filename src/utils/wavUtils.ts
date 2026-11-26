/**
 * Utilities for decoding Gemini unary WAV responses (24kHz, mono, 16-bit PCM, 44-byte RIFF header),
 * creating browser playback URLs, and concatenating multiple WAV clips into one seamless audiobook file.
 */

export function base64ToUint8Array(base64: string): Uint8Array<ArrayBuffer> {
  const binaryString = window.atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(new ArrayBuffer(len));
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

export function createWavObjectUrl(base64: string): string {
  const bytes = base64ToUint8Array(base64);
  const blob = new Blob([bytes], { type: 'audio/wav' });
  return URL.createObjectURL(blob);
}

/**
 * Strips the 44-byte RIFF header from each WAV clip after the first, inserts a natural
 * storytelling silence gap between clips, and produces a single valid RIFF WAV Blob.
 */
export function concatenateWavClips(base64Clips: string[], gapMs = 480): Blob {
  if (base64Clips.length === 0) {
    throw new Error('Không có đoạn âm thanh nào để ghép.');
  }

  const decodedClips = base64Clips.map(base64ToUint8Array);
  if (decodedClips.length === 1) {
    return new Blob([decodedClips[0]], { type: 'audio/wav' });
  }

  const firstClip = decodedClips[0];
  const header = firstClip.slice(0, 44);
  const headerView = new DataView(header.buffer, header.byteOffset, header.byteLength);

  // Extract PCM audio parameters from the first clip's RIFF header (24kHz, 16-bit, mono)
  const sampleRate = headerView.getUint32(24, true) || 24000;
  const numChannels = headerView.getUint16(22, true) || 1;
  const bitsPerSample = headerView.getUint16(34, true) || 16;
  const bytesPerSample = Math.max(1, (bitsPerSample / 8) * numChannels);

  const silenceSamples = Math.floor((sampleRate * gapMs) / 1000);
  const silenceBytesLength = silenceSamples * bytesPerSample;
  const silenceChunk = new Uint8Array(silenceBytesLength);

  const pcmParts: Uint8Array[] = [];
  let totalPcmBytes = 0;

  decodedClips.forEach((clip, idx) => {
    const pcm = clip.length > 44 ? clip.slice(44) : clip;
    pcmParts.push(pcm);
    totalPcmBytes += pcm.length;

    if (idx < decodedClips.length - 1 && silenceBytesLength > 0) {
      pcmParts.push(silenceChunk);
      totalPcmBytes += silenceBytesLength;
    }
  });

  const combined = new Uint8Array(44 + totalPcmBytes);
  combined.set(header, 0);

  const outView = new DataView(combined.buffer);
  // RIFF ChunkSize = 36 + Subchunk2Size
  outView.setUint32(4, 36 + totalPcmBytes, true);
  // data Subchunk2Size
  outView.setUint32(40, totalPcmBytes, true);

  let offset = 44;
  for (const part of pcmParts) {
    combined.set(part, offset);
    offset += part.length;
  }

  return new Blob([combined], { type: 'audio/wav' });
}

export function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function formatTimecode(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '00:00';
  const total = Math.floor(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
