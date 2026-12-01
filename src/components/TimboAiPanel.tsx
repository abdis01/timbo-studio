import React, { useEffect, useRef, useState } from 'react';
import type { ChatMessage } from '../types';
import { RichMathText } from './MathText';
import { TimboLogo } from './TimboLogo';
import { askTimboAi } from '../lib/timboAi';
import { Send } from 'lucide-react';

interface TimboAiPanelProps {
  activeToolName: string;
  toolStateSummary: string;
  activeSection?: string;
  compactHeader?: boolean;
  fullscreen?: boolean;
}

const INITIAL_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'model',
  text: 'Ask me anything — explain a concept, improve some writing, debug code, plan something, or work through a problem.',
};

export const TimboAiPanel: React.FC<TimboAiPanelProps> = ({
  activeToolName,
  toolStateSummary,
  activeSection = 'Studio',
  compactHeader = false,
  fullscreen = false,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const threadContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = threadContainerRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [messages, loading]);

  const sendMessage = async (textToSend?: string) => {
    const trimmed = (textToSend ?? input).trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    if (!textToSend) setInput('');
    setErrorMsg(null);
    setLoading(true);

    try {
      const apiMessages = nextHistory
        .filter((m) => m.id !== 'welcome')
        .map((m) => ({ role: m.role, text: m.text }));

      const data = await askTimboAi(apiMessages, {
        activeSection,
        activeTool: activeToolName,
        toolState: toolStateSummary,
      });

      setMessages((prev) => [
        ...prev,
        {
          id: `m-${Date.now()}`,
          role: 'model',
          text: data.reply || 'No response text returned.',
          model: data.model,
        },
      ]);
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Unable to reach timbo ai service.'
      );
    } finally {
      setLoading(false);
    }
  };

  // In fullscreen mode the chat background fills the viewport while the
  // conversation stays in a comfortable reading column.
  const barInner = fullscreen
    ? 'w-full max-w-[880px] mx-auto px-4 sm:px-6'
    : '';
  const threadInner = fullscreen
    ? 'w-full max-w-[880px] mx-auto p-4 sm:p-5 space-y-3'
    : 'p-3.5 space-y-2.5';

  const quickActions = fullscreen
    ? [
        {
          label: 'Explain a concept',
          prompt:
            'Explain a concept clearly, in simple terms, with a concrete example.',
        },
        {
          label: 'Help me write',
          prompt:
            'Help me write or improve a piece of text. Ask me what it should say and who it is for.',
        },
        {
          label: 'Debug code',
          prompt:
            'Help me debug some code. Ask me to paste the code and the error first.',
        },
      ]
    : [
        {
          label: 'Explain Bench',
          prompt: `Explain the mathematics behind my current ${activeToolName} setup.`,
        },
        {
          label: 'Practice Problem',
          prompt: `Give me a practice problem related to ${activeToolName}.`,
        },
      ];

  return (
    <aside
      aria-label="timbo ai assistant"
      className={`flex flex-col h-full w-full overflow-hidden ${
        fullscreen ? '' : 'rounded-2xl apple-surface'
      }`}
      style={
        fullscreen ? { backgroundColor: 'var(--bg-base)' } : undefined
      }
    >
      {!compactHeader && (
        <div
          className="border-b"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div
            className={`${barInner} flex items-center justify-between gap-2 ${
              fullscreen ? 'py-3' : 'px-3.5 py-2.5'
            }`}
          >
            <div className="flex items-center gap-2 min-w-0">
              <TimboLogo size={fullscreen ? 30 : 24} />
              <div className="min-w-0">
                <h2
                  className={`font-display font-semibold truncate ${
                    fullscreen ? 'text-[16px]' : 'text-[13.5px]'
                  }`}
                  style={{ color: 'var(--text-main)' }}
                >
                  timbo ai
                </h2>
                {fullscreen && (
                  <p
                    className="text-[11.5px] leading-tight truncate"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    Ask me anything
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      <div
        ref={threadContainerRef}
        className="flex-1 overflow-y-auto min-h-[220px]"
      >
        <div className={threadInner}>
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-end gap-2 ${
                msg.role === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              {msg.role === 'model' && (
                <TimboLogo size={20} className="mb-0.5" />
              )}
              <div
                className={`rounded-2xl px-3 py-2 text-xs sm:text-[13px] border ${
                  fullscreen ? 'max-w-[92%]' : 'max-w-[85%]'
                }`}
                style={{
                  backgroundColor:
                    msg.role === 'user'
                      ? 'var(--color-primary)'
                      : 'var(--bg-elevated)',
                  borderColor:
                    msg.role === 'user'
                      ? 'var(--color-primary)'
                      : 'var(--border-subtle)',
                  color: msg.role === 'user' ? '#FFFFFF' : 'var(--text-main)',
                }}
              >
                {msg.role === 'user' ? (
                  <p className="whitespace-pre-wrap">{msg.text}</p>
                ) : (
                  <RichMathText content={msg.text} />
                )}
              </div>
            </div>
          ))}

          {loading && (
            <div
              className="text-xs font-mono px-1"
              style={{ color: 'var(--text-muted)' }}
            >
              Thinking...
            </div>
          )}

          {errorMsg && (
            <div
              role="alert"
              className="p-2.5 rounded-xl border text-xs"
              style={{
                backgroundColor: 'var(--color-cta-soft)',
                borderColor: 'var(--color-cta)',
                color: 'var(--color-cta)',
              }}
            >
              {errorMsg}
            </div>
          )}
        </div>
      </div>

      <div
        className="border-t"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <div
          className={`${barInner} flex items-center gap-1.5 overflow-x-auto ${
            fullscreen ? 'py-2.5' : 'px-3 py-2'
          }`}
        >
          {quickActions.map((action) => (
            <button
              key={action.label}
              type="button"
              onClick={() => sendMessage(action.prompt)}
              className="px-2.5 py-1 rounded-xl border apple-subsurface text-[11px] font-medium whitespace-nowrap shrink-0 min-h-[30px]"
              style={{ color: 'var(--text-main)' }}
            >
              {action.label}
            </button>
          ))}
        </div>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage();
        }}
        className="border-t"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <div
          className={`${barInner} flex items-center gap-2 ${
            fullscreen ? 'py-3' : 'p-2.5'
          }`}
        >
          <input
            type="text"
            aria-label="Message timbo ai"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask timbo ai..."
            className={`flex-1 min-w-0 px-3 rounded-xl border text-xs sm:text-[13px] ${
              fullscreen ? 'py-2.5' : 'py-2'
            }`}
            style={{
              backgroundColor: 'var(--bg-base)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-main)',
            }}
          />
          <button
            type="submit"
            aria-label="Send message to timbo ai"
            disabled={loading || !input.trim()}
            className="apple-cta p-2 rounded-xl disabled:opacity-45 shrink-0 min-h-[36px] min-w-[36px] inline-flex items-center justify-center"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </form>
    </aside>
  );
};
