/**
 * AI Chat — Groq streaming client.
 *
 * Uses the OpenAI-compatible chat completions endpoint with stream:true and
 * exposes a single async generator of text deltas, so the API route can pipe
 * them to the browser as Server-Sent Events.
 */

const GROQ_URL = 'https://api.groq.com/openai/v1/chat/completions';

export interface ChatTurn {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export class ChatUpstreamError extends Error {
  constructor(
    message: string,
    readonly status: number
  ) {
    super(message);
    this.name = 'ChatUpstreamError';
  }
}

export function isGroqConfigured(): boolean {
  return Boolean(process.env.GROQ_API_KEY?.trim());
}

/** Default model — strong, fast, free-tier friendly. Override with GROQ_MODEL. */
const DEFAULT_MODEL = process.env.GROQ_MODEL?.trim() || 'openai/gpt-oss-120b';

/**
 * Stream assistant text deltas for the given turn list.
 * Throws ChatUpstreamError on non-2xx upstream responses.
 */
export async function* streamChat(messages: ChatTurn[]): AsyncGenerator<string> {
  const apiKey = process.env.GROQ_API_KEY?.trim();
  if (!apiKey) {
    throw new ChatUpstreamError('AI is not configured on this server (GROQ_API_KEY missing).', 503);
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 45_000);

  try {
    const res = await fetch(GROQ_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: DEFAULT_MODEL,
        messages,
        stream: true,
        temperature: 0.6,
        max_tokens: 800,
        top_p: 0.9,
      }),
      signal: controller.signal,
    });

    if (!res.ok || !res.body) {
      let detail = `Groq returned ${res.status}`;
      try {
        const body = (await res.json()) as { error?: { message?: string } };
        if (body.error?.message) detail = body.error.message;
      } catch {
        /* keep default detail */
      }
      throw new ChatUpstreamError(detail, res.status === 429 ? 429 : 502);
    }

    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });

      // SSE frames are newline-delimited; keep the trailing partial in buffer.
      const frames = buffer.split('\n');
      buffer = frames.pop() ?? '';

      for (const frame of frames) {
        const line = frame.trim();
        if (!line.startsWith('data:')) continue;
        const data = line.slice(5).trim();
        if (data === '[DONE]') return;
        try {
          const parsed = JSON.parse(data) as {
            choices?: { delta?: { content?: string } }[];
          };
          const delta = parsed.choices?.[0]?.delta?.content;
          if (delta) yield delta;
        } catch {
          /* skip malformed frames */
        }
      }
    }
  } catch (err) {
    if (err instanceof ChatUpstreamError) throw err;
    if (err instanceof Error && err.name === 'AbortError') {
      throw new ChatUpstreamError('The assistant took too long to respond. Please try again.', 504);
    }
    throw new ChatUpstreamError('Could not reach the AI service. Please try again.', 502);
  } finally {
    clearTimeout(timeout);
  }
}
