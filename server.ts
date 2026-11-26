import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ALLOWED_VOICES = new Set(['Kore', 'Charon', 'Puck', 'Fenrir', 'Zephyr']);
const ALLOWED_MODELS = new Set(['gemini-3.8-flash-tts', 'gemini-3.8-flash-lite-tts']);

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error(
      'Chưa tìm thấy GEMINI_API_KEY trên máy chủ. Vui lòng kiểm tra cấu hình khóa API trong mục Settings > Secrets.'
    );
  }
  return new GoogleGenAI({
    apiKey,
    apiVersion: 'v1beta',
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function getErrorStatus(err: unknown): number {
  if (typeof err === 'object' && err !== null) {
    const maybe = err as { status?: number; code?: number; statusCode?: number };
    const code = maybe.status ?? maybe.statusCode ?? maybe.code;
    if (typeof code === 'number' && code >= 400 && code < 600) {
      return code;
    }
  }
  return 500;
}

function formatGeminiError(err: unknown): { status: number; message: string } {
  const status = getErrorStatus(err);
  const rawMessage = err instanceof Error ? err.message : String(err);

  if (status === 403 || rawMessage.includes('PERMISSION_DENIED') || rawMessage.includes('API_KEY_INVALID')) {
    return {
      status: 403,
      message: 'Khóa Gemini API chưa hợp lệ hoặc thiếu quyền truy cập. Vui lòng kiểm tra lại trong Settings > Secrets.',
    };
  }
  if (status === 429 || rawMessage.includes('RESOURCE_EXHAUSTED')) {
    return {
      status: 429,
      message: 'Hệ thống đang tạm chạm giới hạn lượt gọi giọng đọc. Vui lòng chờ vài giây rồi thử lại.',
    };
  }
  if (status === 404 || rawMessage.includes('NOT_FOUND')) {
    return {
      status: 404,
      message: 'Mô hình giọng đọc được yêu cầu hiện không khả dụng. Vui lòng thử chuyển chế độ giọng đọc.',
    };
  }
  if (status === 503 || rawMessage.includes('UNAVAILABLE') || rawMessage.includes('high demand')) {
    return {
      status: 503,
      message: 'Máy chủ giọng đọc đang quá tải tạm thời. Vui lòng chờ vài giây rồi bấm thử lại.',
    };
  }
  return {
    status,
    message: 'Không thể xử lý yêu cầu lúc này. Vui lòng thử lại sau ít giây.',
  };
}

async function withRetry<T>(fn: () => Promise<T>, maxRetries = 2): Promise<T> {
  let lastError: unknown;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (err) {
      lastError = err;
      const status = getErrorStatus(err);
      const isRetryable = status === 429 || status === 500 || status === 502 || status === 503 || status === 504;
      if (!isRetryable || attempt === maxRetries) {
        throw err;
      }
      const delayMs = 800 * Math.pow(2, attempt);
      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }
  }
  throw lastError;
}

function stripSpeakerPrefix(paragraph: string): string {
  return paragraph.replace(/^(Dũng|Thục Anh|Gia|Tùng|Đức|Quân|Nhân|Uy)\s*:\s*/i, '').trim();
}

function isThucAnhLine(paragraph: string): boolean {
  return /^Thục Anh\s*:/i.test(paragraph.trim());
}

function buildSingleSpeakerText(paragraphs: string[], hideSpeakerLabels: boolean): string {
  return paragraphs
    .map((line) => {
      const trimmed = line.trim();
      if (!trimmed) return '';
      if (!hideSpeakerLabels) return trimmed;
      const match = trimmed.match(/^(Dũng|Thục Anh|Gia|Tùng|Đức|Quân|Nhân|Uy)\s*:\s*(.*)$/i);
      if (match) {
        return `"${match[2].trim()}"`;
      }
      return trimmed;
    })
    .filter(Boolean)
    .join('\n\n');
}

interface DramaTurn {
  speaker: 'NguoiKe' | 'ThucAnh';
  text: string;
  style: string;
}

function buildDramaTurns(
  paragraphs: string[],
  baseStyle: string,
  femaleStyle: string,
  hideSpeakerLabels: boolean
): DramaTurn[] {
  const rawTurns: DramaTurn[] = [];

  for (const para of paragraphs) {
    const trimmed = para.trim();
    if (!trimmed) continue;

    if (isThucAnhLine(trimmed)) {
      const spoken = stripSpeakerPrefix(trimmed);
      rawTurns.push({
        speaker: 'ThucAnh',
        text: spoken,
        style: femaleStyle,
      });
    } else {
      const spoken = hideSpeakerLabels ? stripSpeakerPrefix(trimmed) : trimmed;
      rawTurns.push({
        speaker: 'NguoiKe',
        text: spoken,
        style: baseStyle,
      });
    }
  }

  // Merge consecutive turns by the same speaker to keep prosody fluid
  const merged: DramaTurn[] = [];
  for (const turn of rawTurns) {
    const prev = merged[merged.length - 1];
    if (prev && prev.speaker === turn.speaker) {
      prev.text = `${prev.text}\n${turn.text}`;
    } else {
      merged.push({ ...turn });
    }
  }

  return merged;
}

function calculateWavDurationSeconds(wavBuffer: Buffer): number {
  if (wavBuffer.length <= 44) return 0;
  const isRiff = wavBuffer.toString('ascii', 0, 4) === 'RIFF';
  const byteRate = isRiff ? wavBuffer.readUInt32LE(28) : 48000;
  const safeByteRate = byteRate > 0 ? byteRate : 48000;
  const dataBytes = wavBuffer.length - 44;
  return Number((dataBytes / safeByteRate).toFixed(2));
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '2mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.post('/api/tts/segment', async (req: Request, res: Response) => {
    try {
      const body = req.body as {
        paragraphs?: unknown;
        text?: unknown;
        mode?: unknown;
        model?: unknown;
        voiceName?: unknown;
        maleVoice?: unknown;
        femaleVoice?: unknown;
        stylePrompt?: unknown;
        femaleStylePrompt?: unknown;
        hideSpeakerLabels?: unknown;
      };

      const paragraphs: string[] = Array.isArray(body.paragraphs)
        ? body.paragraphs.filter((p): p is string => typeof p === 'string' && p.trim().length > 0)
        : typeof body.text === 'string'
          ? body.text
              .split(/\n+/)
              .map((line) => line.trim())
              .filter(Boolean)
          : [];

      if (paragraphs.length === 0) {
        res.status(400).json({ error: 'Vui lòng cung cấp nội dung văn bản cần chuyển thành giọng nói.' });
        return;
      }

      const totalChars = paragraphs.join('\n').length;
      if (totalChars > 5000) {
        res.status(400).json({ error: 'Đoạn văn bản quá dài (tối đa 5.000 ký tự mỗi phân đoạn).' });
        return;
      }

      const mode = body.mode === 'drama' ? 'drama' : 'single';
      const requestedModel = typeof body.model === 'string' && ALLOWED_MODELS.has(body.model)
        ? body.model
        : 'gemini-3.8-flash-tts';

      const voiceName = typeof body.voiceName === 'string' && ALLOWED_VOICES.has(body.voiceName)
        ? body.voiceName
        : 'Charon';
      const maleVoice = typeof body.maleVoice === 'string' && ALLOWED_VOICES.has(body.maleVoice)
        ? body.maleVoice
        : 'Charon';
      const femaleVoice = typeof body.femaleVoice === 'string' && ALLOWED_VOICES.has(body.femaleVoice)
        ? body.femaleVoice
        : 'Kore';
      const hideSpeakerLabels = body.hideSpeakerLabels !== false;

      const stylePrompt =
        typeof body.stylePrompt === 'string' && body.stylePrompt.trim().length > 0
          ? body.stylePrompt.trim()
          : 'Vietnamese literary audiobook narrator, expressive storytelling intonation, natural pauses between sentences, rich emotional cadence.';

      const femaleStylePrompt =
        typeof body.femaleStylePrompt === 'string' && body.femaleStylePrompt.trim().length > 0
          ? body.femaleStylePrompt.trim()
          : `Young Vietnamese woman character (Thục Anh), expressive natural acting matching the scene mood: ${stylePrompt}`;

      const ai = getGeminiClient();

      let base64Audio: string | undefined;

      if (mode === 'drama') {
        const turns = buildDramaTurns(paragraphs, stylePrompt, femaleStylePrompt, hideSpeakerLabels);
        const uniqueSpeakers = new Set(turns.map((t) => t.speaker));

        if (uniqueSpeakers.size === 2) {
          // Multi-speaker screenplay narration using gemini-3.8-flash-tts (exactly 2 speakers)
          const parts = turns.map((turn) => ({
            text: `${turn.speaker}: ${turn.text}`,
            speechMetadata: {
              speaker: turn.speaker,
              style: turn.style,
            },
          }));

          const response = await withRetry(() =>
            ai.models.generateContent({
              model: 'gemini-3.8-flash-tts',
              contents: [{ role: 'user', parts }],
              config: {
                responseModalities: ['AUDIO'],
                speechConfig: {
                  multiSpeakerVoiceConfig: {
                    speakerVoiceConfigs: [
                      {
                        speaker: 'NguoiKe',
                        voiceConfig: {
                          prebuiltVoiceConfig: { voiceName: maleVoice },
                        },
                      },
                      {
                        speaker: 'ThucAnh',
                        voiceConfig: {
                          prebuiltVoiceConfig: { voiceName: femaleVoice },
                        },
                      },
                    ],
                  },
                },
              },
            })
          );

          base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
        } else {
          // Only one speaker appears in this segment -> route cleanly to single-speaker voiceConfig
          const singleSpeaker = turns[0]?.speaker === 'ThucAnh' ? femaleVoice : maleVoice;
          const singleStyle = turns[0]?.speaker === 'ThucAnh' ? femaleStylePrompt : stylePrompt;
          const cleanText = turns.map((t) => t.text).join('\n\n');

          const response = await withRetry(() =>
            ai.models.generateContent({
              model: 'gemini-3.8-flash-tts',
              contents: [
                {
                  role: 'user',
                  parts: [
                    {
                      text: cleanText,
                      speechMetadata: {
                        style: singleStyle,
                      },
                    },
                  ],
                },
              ],
              config: {
                responseModalities: ['AUDIO'],
                speechConfig: {
                  voiceConfig: {
                    prebuiltVoiceConfig: { voiceName: singleSpeaker },
                  },
                },
              },
            })
          );

          base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
        }
      } else {
        const cleanText = buildSingleSpeakerText(paragraphs, hideSpeakerLabels);
        const response = await withRetry(() =>
          ai.models.generateContent({
            model: requestedModel,
            contents: [
              {
                role: 'user',
                parts: [
                  {
                    text: cleanText,
                    speechMetadata: {
                      style: stylePrompt,
                    },
                  },
                ],
              },
            ],
            config: {
              responseModalities: ['AUDIO'],
              speechConfig: {
                voiceConfig: {
                  prebuiltVoiceConfig: { voiceName },
                },
              },
            },
          })
        );

        base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      }

      if (!base64Audio) {
        res.status(502).json({ error: 'Máy chủ giọng đọc không trả về dữ liệu âm thanh. Vui lòng thử lại.' });
        return;
      }

      const wavBuffer = Buffer.from(base64Audio, 'base64');
      const durationSeconds = calculateWavDurationSeconds(wavBuffer);

      res.json({
        audioBase64: base64Audio,
        mimeType: 'audio/wav',
        durationSeconds,
      });
    } catch (err) {
      const formatted = formatGeminiError(err);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  app.post('/api/story/direct', async (req: Request, res: Response) => {
    try {
      const { text } = req.body as { text?: unknown };
      if (typeof text !== 'string' || text.trim().length < 20) {
        res.status(400).json({ error: 'Vui lòng nhập ít nhất 20 ký tự văn bản để phân tích ngữ điệu kể chuyện.' });
        return;
      }
      if (text.length > 15000) {
        res.status(400).json({ error: 'Văn bản tùy chỉnh hỗ trợ tối đa 15.000 ký tự mỗi lần phân tích.' });
        return;
      }

      const ai = getGeminiClient();

      const directPrompt = `Hãy chia đoạn truyện tiếng Việt sau thành các phân đoạn kể chuyện hợp lý (mỗi phân đoạn khoảng 90–180 từ) để chuyển thành giọng nói truyền cảm.
QUY TẮC BẮT BUỘC:
1. Giữ NGUYÊN VĂN 100% từng từ của văn bản gốc trong mảng paragraphs, không được lược bỏ, tóm tắt hay viết lại câu chữ.
2. Đặt tiêu đề ngắn gọn cho từng phân đoạn (tiếng Việt).
3. Gán nhãn cảm xúc (emotionLabel, ví dụ: "Ấm áp · Hoài niệm") và nhịp đọc (pacingLabel, ví dụ: "Nhịp chậm, ngắt nghỉ sâu").
4. Viết chỉ dẫn ngữ điệu chi tiết bằng tiếng Anh (stylePrompt) tối ưu cho hệ thống TTS kể chuyện tiếng Việt (nêu rõ sắc thái giọng, nhịp độ, độ nhấn nhá, khoảng lặng cảm xúc).
5. Viết thêm femaleStylePrompt mô tả sắc thái giọng nhân vật nữ nếu có lời thoại nữ.

Văn bản gốc:
${text.trim()}`;

      const directSchema = {
        type: Type.OBJECT,
        properties: {
          storyTitle: { type: Type.STRING, description: 'Tiêu đề ngắn gọn cho đoạn truyện.' },
          segments: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING, description: 'Tên phân đoạn ngắn gọn.' },
                emotionLabel: { type: Type.STRING, description: 'Sắc thái cảm xúc tiếng Việt.' },
                pacingLabel: { type: Type.STRING, description: 'Nhịp đọc tiếng Việt.' },
                stylePrompt: { type: Type.STRING, description: 'Detailed TTS storytelling prosody direction in English.' },
                femaleStylePrompt: { type: Type.STRING, description: 'Detailed female character voice direction in English.' },
                paragraphs: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: 'Verbatim original paragraphs belonging to this segment.',
                },
              },
              required: ['title', 'emotionLabel', 'pacingLabel', 'stylePrompt', 'femaleStylePrompt', 'paragraphs'],
            },
          },
        },
        required: ['storyTitle', 'segments'],
      };

      let response;
      try {
        response = await withRetry(() =>
          ai.models.generateContent({
            model: 'gemini-4-hydrogen',
            contents: directPrompt,
            config: {
              thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
              responseMimeType: 'application/json',
              responseSchema: directSchema,
            },
          })
        );
      } catch (primaryErr) {
        if (getErrorStatus(primaryErr) !== 503) {
          throw primaryErr;
        }
        response = await withRetry(() =>
          ai.models.generateContent({
            model: 'gemini-3.1-flash-lite',
            contents: directPrompt,
            config: {
              responseMimeType: 'application/json',
              responseSchema: directSchema,
            },
          })
        );
      }

      const rawJson = (response.text ?? '{}').trim();
      const parsed = JSON.parse(rawJson) as {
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

      if (!Array.isArray(parsed.segments) || parsed.segments.length === 0) {
        res.status(502).json({ error: 'Không thể tách phân đoạn từ văn bản này. Vui lòng thử lại.' });
        return;
      }

      res.json({
        storyTitle: parsed.storyTitle || 'Truyện tùy chỉnh',
        segments: parsed.segments,
      });
    } catch (err) {
      const formatted = formatGeminiError(err);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  const isProduction = process.env.NODE_ENV === 'production';
  const distDir = path.resolve(__dirname, 'dist');

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else if (fs.existsSync(distDir)) {
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
