export interface TimboAiContext {
  activeSection?: string;
  activeTool?: string;
  toolState?: string;
}

export interface TimboAiMessage {
  role: 'user' | 'model';
  text: string;
}

export interface TimboAiReply {
  reply: string;
  model: string;
}

const AI_PROXY_URL = (
  import.meta.env.VITE_AI_PROXY_URL ||
  'https://timbo-ai.abdijamhuri.workers.dev'
).replace(/\/+$/, '');

const AI_MODEL = import.meta.env.VITE_AI_MODEL || 'openai/gpt-oss-120b';

const SYSTEM_INSTRUCTION = [
  'You are timbo ai, a precise, concise STEM tutor and computational workbench assistant inside timbo studio.',
  'You specialize in Mathematics (Calculus, Linear Algebra, Coordinate Geometry), Physics (Mechanics, Waves, Gravitation, Electromagnetism), and Computer Science (Python, C++, Algorithms, Graph Theory, Cybersecurity, AI), aligned with both university standards and the Tanzanian TIE/NECTA syllabus.',
  'Format mathematical expressions cleanly using LaTeX wrapped in $...$ for inline math or $$...$$ for display equations.',
  'Keep responses direct, practical, and free of filler phrases.',
].join('\n');

function contextBlock(context?: TimboAiContext): string {
  const lines: string[] = [];
  if (context?.activeSection) {
    lines.push(`Active section: ${context.activeSection}`);
  }
  if (context?.activeTool) {
    lines.push(`Active studio tool: ${context.activeTool}`);
  }
  if (context?.toolState) {
    lines.push(`Current workspace data: ${context.toolState}`);
  }
  return lines.length > 0 ? `\nCurrent user context:\n${lines.join('\n')}` : '';
}

async function viaLocalServer(
  messages: TimboAiMessage[],
  context?: TimboAiContext
): Promise<TimboAiReply> {
  const res = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages, context }),
    signal: AbortSignal.timeout(60_000),
  });

  const contentType = res.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    throw new Error('Local AI endpoint unavailable.');
  }

  const data = (await res.json()) as {
    reply?: string;
    error?: string;
    model?: string;
  };

  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }

  return { reply: data.reply ?? '', model: data.model || AI_MODEL };
}

async function viaWorker(
  messages: TimboAiMessage[],
  context?: TimboAiContext
): Promise<TimboAiReply> {
  const res = await fetch(`${AI_PROXY_URL}/v1/chat/completions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: AI_MODEL,
      temperature: 0.6,
      max_tokens: 2048,
      messages: [
        {
          role: 'system',
          content: SYSTEM_INSTRUCTION + contextBlock(context),
        },
        ...messages.map((message) => ({
          role: message.role === 'model' ? 'assistant' : 'user',
          content: message.text,
        })),
      ],
    }),
    signal: AbortSignal.timeout(60_000),
  });

  const data = (await res.json().catch(() => null)) as {
    choices?: Array<{ message?: { content?: string } }>;
    error?: { message?: string };
  } | null;

  if (!res.ok) {
    throw new Error(
      data?.error?.message || `AI proxy returned ${res.status}.`
    );
  }

  return {
    reply: data?.choices?.[0]?.message?.content ?? '',
    model: AI_MODEL,
  };
}

/**
 * Sends a conversation to timbo ai.
 *
 * On the local Node server this uses /api/chat. On a static host such as
 * GitHub Pages there is no Node process, so it falls back to calling the
 * Cloudflare Worker directly (the provider key stays in Cloudflare).
 */
export async function askTimboAi(
  messages: TimboAiMessage[],
  context?: TimboAiContext
): Promise<TimboAiReply> {
  try {
    return await viaLocalServer(messages, context);
  } catch {
    return await viaWorker(messages, context);
  }
}
