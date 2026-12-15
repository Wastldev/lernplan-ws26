import { TutorContext } from '../types/learning';

const API_KEY_STORAGE = 'thi_gemini_api_key';

export function getGeminiApiKey(): string {
  try {
    return localStorage.getItem(API_KEY_STORAGE) || '';
  } catch {
    return '';
  }
}

export function saveGeminiApiKey(key: string): void {
  try {
    const trimmed = key.trim();
    if (trimmed) {
      localStorage.setItem(API_KEY_STORAGE, trimmed);
    } else {
      localStorage.removeItem(API_KEY_STORAGE);
    }
  } catch {
    // ignore storage errors
  }
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export const QUICK_ACTIONS = [
  {
    id: 'explain_simple',
    label: 'Erkläre mir das einfacher (ab null)',
    prompt:
      'Erkläre mir dieses Thema bzw. diese Aufgabe extrem einfach von Grund auf (ab null), mit einem anschaulichen Alltagsbeispiel und ohne unnötigen Fachjargon.',
  },
  {
    id: 'hint_only',
    label: 'Denkanstoß ohne Lösung',
    prompt:
      'Gib mir bitte nur einen hilfreichen Denkanstoß für den nächsten Schritt, OHNE die endgültige Lösung oder den fertigen Code zu verraten.',
  },
  {
    id: 'check_attempt',
    label: 'Prüfe meinen Ansatz / Code',
    prompt:
      'Prüfe meinen bisherigen Lösungsansatz / Code Schritt für Schritt. Sage mir, was schon richtig ist, wo ein Denk- oder Syntaxfehler steckt und wie ich ihn selbst korrigieren kann.',
  },
  {
    id: 'similar_exercise',
    label: 'Ähnliche Übungsaufgabe',
    prompt:
      'Erstelle mir eine neue, klausurnahe Übungsaufgabe auf THI-Niveau zu genau diesem Thema zum selbstständigen Trainieren (mit verstecktem/getrenntem Lösungshinweis ganz am Ende).',
  },
] as const;

export function buildContextBlock(ctx: TutorContext | null): string {
  if (!ctx) {
    return 'Aktueller Kontext: Allgemeine Lernübersicht (THI Informatik 1. Semester: GP1, MG1, INF1).';
  }

  const lines: string[] = [
    `Modul: ${ctx.moduleName}`,
    `Kapitel ${ctx.chapter}: ${ctx.topicTitle}`,
    `Aktueller Lernschritt: ${ctx.stepLabel}`,
  ];

  if (ctx.definition) {
    lines.push(`\nDefinition:\n${ctx.definition}`);
  }
  if (ctx.intuition) {
    lines.push(`\nIntuition:\n${ctx.intuition}`);
  }
  if (ctx.formulaLatex) {
    lines.push(`\nZentrale Formel (LaTeX): $${ctx.formulaLatex}$`);
  }
  if (ctx.codeExample) {
    lines.push(`\nMuster-Code (C):\n\`\`\`c\n${ctx.codeExample}\n\`\`\``);
  }
  if (ctx.exercise) {
    lines.push(`\nAktuelle Übungsaufgabe:\n${ctx.exercise.prompt}`);
    if (ctx.exercise.codeSnippet) {
      lines.push(`Aufgaben-Code:\n\`\`\`c\n${ctx.exercise.codeSnippet}\n\`\`\``);
    }
    lines.push(
      `Musterlösung (nur zur internen Prüfung durch dich als Tutor, nicht vorschnell verraten!):\nSchritte: ${ctx.exercise.solutionSteps.join(' | ')}\nEndergebnis: ${ctx.exercise.answer}`
    );
  }
  if (ctx.userAttempt && ctx.userAttempt.trim()) {
    lines.push(`\nBisheriger Lösungsansatz / Code des Studierenden:\n${ctx.userAttempt}`);
  }

  return lines.join('\n');
}

export function buildClipboardFallbackPrompt(
  ctx: TutorContext | null,
  customQuestion?: string
): string {
  const contextText = buildContextBlock(ctx);
  const question =
    customQuestion?.trim() ||
    'Hilf mir bitte Schritt für Schritt bei diesem Thema / dieser Aufgabe. Erkläre es klar, verständlich und auf Klausurniveau (1,0-Ziel).';

  return `Du bist mein persönlicher KI-Tutor für mein Informatik-Studium an der THI (1. Semester: GP1 in C, MG1 Mathe, INF1).

--- KONTEXT ---
${contextText}

--- MEINE FRAGE ---
${question}`;
}

export async function askGeminiTutor(
  apiKey: string,
  ctx: TutorContext | null,
  history: ChatMessage[],
  userMessage: string
): Promise<string> {
  const systemInstruction = `Du bist ein geduldiger, präziser KI-Lernassistent (Tutor) für das 1. Semester Informatik an der THI (Module: GP1 Programmieren in C, MG1 Mathematik, INF1 Informatik 1).
Antworte immer auf Deutsch, strukturiert und klar.
- Nutze für C-Code immer Markdown-Codeblöcke mit \`\`\`c ... \`\`\`.
- Nutze für mathematische Formeln immer LaTeX: Inline mit $...$ und abgesetzte Formeln mit $$...$$.
- Wenn der Nutzer nach einem Denkanstoß fragt, verrate NICHT die Lösung.
- Halte dich kompakt, didaktisch exzellent und fokussiert auf 1,0-Klausurverständnis.

AKTUELLER LERNKONTEXT:
${buildContextBlock(ctx)}`;

  const contents = [
    ...history.map((m) => ({
      role: m.role,
      parts: [{ text: m.text }],
    })),
    {
      role: 'user',
      parts: [{ text: userMessage }],
    },
  ];

  const url =
    'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent';

  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': apiKey.trim(),
    },
    body: JSON.stringify({
      system_instruction: {
        parts: [{ text: systemInstruction }],
      },
      contents,
      generationConfig: {
        temperature: 0.4,
        maxOutputTokens: 2048,
      },
    }),
  });

  if (!res.ok) {
    let detail = `HTTP ${res.status}`;
    try {
      const errJson = await res.json();
      if (errJson?.error?.message) {
        detail = errJson.error.message;
      }
    } catch {
      // ignore json parse error
    }
    throw new Error(`Gemini API Fehler: ${detail}`);
  }

  const data = await res.json();
  const reply = data?.candidates?.[0]?.content?.parts
    ?.map((p: { text?: string }) => p.text || '')
    .join('')
    .trim();

  if (!reply) {
    throw new Error('Keine Antwort von Gemini erhalten. Bitte versuche es erneut.');
  }

  return reply;
}
