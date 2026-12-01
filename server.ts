import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

// timbo studio talks to the same public Cloudflare Worker as the Timbo Note
// app. The provider key lives only in Cloudflare, never in this project.
const AI_PROXY_URL = (
  process.env.AI_PROXY_URL || 'https://timbo-ai.abdijamhuri.workers.dev'
).replace(/\/+$/, '');
const AI_MODEL = process.env.AI_MODEL || 'openai/gpt-oss-120b';

interface ChatMessageInput {
  role: 'user' | 'model';
  text: string;
}

interface ChatRequestBody {
  messages?: ChatMessageInput[];
  context?: {
    activeSection?: string;
    activeTool?: string;
    toolState?: string;
  };
  model?: string;
}

interface ChatCompletionResponse {
  choices?: Array<{ message?: { content?: string } }>;
  error?: { message?: string };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true, aiProxy: AI_PROXY_URL, model: AI_MODEL });
  });

  app.post('/api/chat', async (req: Request, res: Response) => {
    try {
      const body = req.body as ChatRequestBody;
      const messages = Array.isArray(body.messages) ? body.messages : [];
      if (messages.length === 0) {
        res.status(400).json({ error: 'Messages array is required.' });
        return;
      }

      const contextLines: string[] = [];
      if (body.context?.activeSection) {
        contextLines.push(`Active section: ${body.context.activeSection}`);
      }
      if (body.context?.activeTool) {
        contextLines.push(`Active studio tool: ${body.context.activeTool}`);
      }
      if (body.context?.toolState) {
        contextLines.push(`Current workspace data: ${body.context.toolState}`);
      }

      const systemInstruction = [
        'You are timbo ai, a general-purpose assistant inside timbo studio.',
        'You are especially strong in mathematics, physics and computer science, but you can help with anything: writing, coding, study, planning, everyday questions, translation, brainstorming and more.',
        'Answer like a knowledgeable friend: direct, accurate and practical. Skip filler, moralising and repeating the question back.',
        'Use Markdown for structure, and LaTeX ($...$ inline, $$...$$ display) only when the answer involves mathematics.',
        'If a request is ambiguous, ask one short clarifying question instead of guessing.',
        contextLines.length > 0 ? `\nCurrent user context:\n${contextLines.join('\n')}` : '',
      ]
        .filter(Boolean)
        .join('\n');

      const latest = messages[messages.length - 1];
      const priorMessages = messages.slice(0, -1);

      const upstream = await fetch(`${AI_PROXY_URL}/v1/chat/completions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: AI_MODEL,
          temperature: 0.6,
          max_tokens: 4096,
          messages: [
            { role: 'system', content: systemInstruction },
            ...priorMessages.map((m) => ({
              role: m.role === 'model' ? 'assistant' : 'user',
              content: m.text,
            })),
            { role: 'user', content: latest.text },
          ],
        }),
        signal: AbortSignal.timeout(60_000),
      });

      const raw = await upstream.text();
      let data: ChatCompletionResponse | null = null;
      try {
        data = JSON.parse(raw) as ChatCompletionResponse;
      } catch {
        data = null;
      }

      if (!upstream.ok) {
        const upstreamError =
          data?.error?.message || `AI proxy returned ${upstream.status}.`;
        res.status(502).json({ error: upstreamError });
        return;
      }

      const replyText = data?.choices?.[0]?.message?.content ?? '';

      res.json({
        reply: replyText,
        model: AI_MODEL,
      });
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Failed to generate AI response.';
      const status =
        typeof (err as { status?: unknown })?.status === 'number'
          ? (err as { status: number }).status
          : 500;
      res.status(status >= 400 && status < 600 ? status : 500).json({
        error: message,
      });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('*', (_req: Request, res: Response) => {
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`timbo studio server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Server startup failed:', err);
  process.exit(1);
});
