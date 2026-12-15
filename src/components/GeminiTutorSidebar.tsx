import React, { useEffect, useRef, useState } from 'react';
import {
  X,
  Sparkles,
  Send,
  Copy,
  Check,
  Settings,
  Trash2,
  Loader2,
  Bot,
} from 'lucide-react';
import { TutorContext } from '../types/learning';
import {
  askGeminiTutor,
  buildClipboardFallbackPrompt,
  ChatMessage,
  QUICK_ACTIONS,
} from '../utils/gemini';
import { TutorMessageRenderer } from './TutorMessageRenderer';

interface GeminiTutorSidebarProps {
  open: boolean;
  onClose: () => void;
  apiKey: string;
  onOpenSettings: () => void;
  context: TutorContext | null;
  pendingPrompt: { id: number; text: string } | null;
  onConsumePendingPrompt: () => void;
}

export const GeminiTutorSidebar: React.FC<GeminiTutorSidebarProps> = ({
  open,
  onClose,
  apiKey,
  onOpenSettings,
  context,
  pendingPrompt,
  onConsumePendingPrompt,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading, open]);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    if (!apiKey) {
      setInput(trimmed);
      return;
    }

    setError(null);
    const nextHistory: ChatMessage[] = [...messages, { role: 'user', text: trimmed }];
    setMessages(nextHistory);
    setInput('');
    setLoading(true);

    try {
      const reply = await askGeminiTutor(apiKey, context, messages, trimmed);
      setMessages((prev) => [...prev, { role: 'model', text: reply }]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unbekannter Fehler bei Gemini.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (open && pendingPrompt) {
      const promptText = pendingPrompt.text;
      onConsumePendingPrompt();
      if (apiKey) {
        void sendMessage(promptText);
      } else {
        setInput(promptText);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, pendingPrompt]);

  const handleCopyFallback = async (customPrompt?: string) => {
    const fullPrompt = buildClipboardFallbackPrompt(context, customPrompt || input);
    try {
      await navigator.clipboard.writeText(fullPrompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setError('Kopieren in die Zwischenablage fehlgeschlagen.');
    }
  };

  if (!open) return null;

  return (
    <div className="tutor-overlay" onClick={onClose}>
      <aside
        className="tutor-panel"
        onClick={(e) => e.stopPropagation()}
        aria-label="Gemini KI-Tutor"
      >
        <div className="tutor-sheet-handle" />

        <div className="tutor-header">
          <div className="tutor-title">
            <div className="tutor-avatar">
              <Sparkles size={16} />
            </div>
            <div>
              <strong>Gemini KI-Tutor</strong>
              <div className="tutor-sub">
                {context
                  ? `${context.moduleName} · Kap. ${context.chapter}`
                  : 'Kontextbezogener Lernassistent'}
              </div>
            </div>
          </div>

          <div className="tutor-header-actions">
            {messages.length > 0 && (
              <button
                className="icon-btn"
                onClick={() => {
                  setMessages([]);
                  setError(null);
                }}
                title="Chat leeren"
              >
                <Trash2 size={15} />
              </button>
            )}
            <button
              className="icon-btn"
              onClick={onOpenSettings}
              title="API-Key Einstellungen"
            >
              <Settings size={15} />
            </button>
            <button className="icon-btn" onClick={onClose} title="Schließen">
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Kontext-Pill */}
        {context && (
          <div className="tutor-context-bar">
            <span className="tutor-context-dot" />
            <span className="tutor-context-text">
              Kontext aktiv: <strong>{context.topicTitle}</strong>
              {context.exercise ? ' · Übungsaufgabe' : ` · ${context.stepLabel}`}
            </span>
          </div>
        )}

        {/* Quick Actions */}
        <div className="tutor-quick-actions">
          {QUICK_ACTIONS.map((qa) => (
            <button
              key={qa.id}
              className="tutor-qa-pill"
              disabled={loading}
              onClick={() => {
                if (apiKey) {
                  void sendMessage(qa.prompt);
                } else {
                  void handleCopyFallback(qa.prompt);
                }
              }}
            >
              {qa.label}
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="tutor-messages" ref={scrollRef}>
          {!apiKey ? (
            <div className="tutor-setup-box">
              <div className="tutor-setup-icon">
                <Bot size={26} className="text-accent" />
              </div>
              <h4>Gemini KI-Tutor in 2 Schritten aktivieren</h4>
              <ol className="tutor-setup-steps">
                <li>
                  Erstelle dir kostenlos einen API-Key in{' '}
                  <a
                    href="https://aistudio.google.com/apikey"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Google AI Studio
                  </a>
                  .
                </li>
                <li>
                  Trage den Key in den Einstellungen ein (bleibt 100% lokal in deinem
                  Browser).
                </li>
              </ol>

              <div className="tutor-setup-actions">
                <button className="btn-primary" onClick={onOpenSettings}>
                  <Settings size={15} /> API-Key jetzt eingeben
                </button>
                <button
                  className="btn-secondary"
                  onClick={() => void handleCopyFallback()}
                >
                  {copied ? (
                    <>
                      <Check size={15} className="text-green" /> Prompt kopiert!
                    </>
                  ) : (
                    <>
                      <Copy size={15} /> Aufgabe + Prompt für Gemini kopieren
                    </>
                  )}
                </button>
              </div>
            </div>
          ) : messages.length === 0 ? (
            <div className="tutor-empty">
              <p>
                Stell mir jede Frage zum aktuellen Thema oder klicke oben auf eine
                Schnellaktion. Ich kenne bereits deine Lektion, Formeln, Code und
                Übungsaufgaben!
              </p>
            </div>
          ) : (
            messages.map((m, idx) => (
              <div key={idx} className={`tutor-msg ${m.role}`}>
                {m.role === 'model' ? (
                  <TutorMessageRenderer text={m.text} />
                ) : (
                  <p className="tutor-user-text">{m.text}</p>
                )}
              </div>
            ))
          )}

          {loading && (
            <div className="tutor-msg model tutor-loading">
              <Loader2 size={16} className="spin" /> Gemini denkt nach…
            </div>
          )}

          {error && <div className="tutor-error">{error}</div>}
        </div>

        {/* Footer Input */}
        <form
          className="tutor-input-bar"
          onSubmit={(e) => {
            e.preventDefault();
            if (apiKey) {
              void sendMessage(input);
            } else {
              void handleCopyFallback(input);
            }
          }}
        >
          <input
            type="text"
            className="tutor-input"
            placeholder={
              apiKey
                ? 'Frage an den KI-Tutor stellen...'
                : 'Frage eingeben & mit Kontext kopieren...'
            }
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={loading}
          />
          {apiKey ? (
            <button
              type="submit"
              className="tutor-send-btn"
              disabled={loading || !input.trim()}
              title="Senden"
            >
              <Send size={16} />
            </button>
          ) : (
            <button
              type="submit"
              className="tutor-send-btn"
              title="Aufgabe + Prompt kopieren"
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
            </button>
          )}
        </form>
      </aside>
    </div>
  );
};
