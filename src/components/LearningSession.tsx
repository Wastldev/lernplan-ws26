import React, { useState } from 'react';
import {
  BookOpen,
  Code2,
  Brain,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  ArrowLeft,
  RotateCw,
} from 'lucide-react';
import { MasteryLevel, SM2Quality, TopicLesson, UserProgress } from '../types/learning';
import { MathBlock } from './MathBlock';
import { CodeBlock } from './CodeBlock';

interface LearningSessionProps {
  topic: TopicLesson;
  progress: UserProgress;
  onRateFlashcard: (cardId: string, quality: SM2Quality) => void;
  onSetMastery: (topicId: string, level: MasteryLevel) => void;
  onSaveBlurting: (topicId: string, text: string) => void;
  onBack: () => void;
}

export const LearningSession: React.FC<LearningSessionProps> = ({
  topic,
  progress,
  onRateFlashcard,
  onSetMastery,
  onSaveBlurting,
  onBack,
}) => {
  const [stage, setStage] = useState<1 | 2 | 3>(1);
  const [hintLevel, setHintLevel] = useState<Record<string, number>>({});
  const [showSolution, setShowSolution] = useState<Record<string, boolean>>({});
  const [scratchNotes, setScratchNotes] = useState<Record<string, string>>({});
  const [flippedCard, setFlippedCard] = useState<Record<string, boolean>>({});
  const [blurtingInput, setBlurtingInput] = useState(
    progress.blurtingNotes[topic.id] || ''
  );
  const [showBlurtingCompare, setShowBlurtingCompare] = useState(false);

  const currentMastery = progress.topicMastery[topic.id] || 'red';

  return (
    <div className="session-container">
      <div className="session-header">
        <button className="btn-ghost" onClick={onBack}>
          <ArrowLeft size={16} /> Zurück
        </button>
        <div className="mastery-pills">
          <span className="muted-label">Beherrschung:</span>
          {(['red', 'yellow', 'green'] as MasteryLevel[]).map((lvl) => (
            <button
              key={lvl}
              className={`mastery-pill ${lvl} ${currentMastery === lvl ? 'active' : ''}`}
              onClick={() => onSetMastery(topic.id, lvl)}
            >
              {lvl === 'red' ? 'Rot (Lücke)' : lvl === 'yellow' ? 'Gelb (Unsicher)' : 'Grün (1,0-ready)'}
            </button>
          ))}
        </div>
      </div>

      <div className="session-title-block">
        <h2>{topic.title}</h2>
        <p className="subtitle">{topic.subtitle}</p>
      </div>

      {/* 3-Stufen-Stepper für das Thema */}
      <div className="stage-tabs">
        <button
          className={`stage-tab ${stage === 1 ? 'active' : ''}`}
          onClick={() => setStage(1)}
        >
          <BookOpen size={16} /> 1. Verstehen (Micro-Lektion)
        </button>
        <button
          className={`stage-tab ${stage === 2 ? 'active' : ''}`}
          onClick={() => setStage(2)}
        >
          <Code2 size={16} /> 2. Geführtes Rechnen &amp; Code
        </button>
        <button
          className={`stage-tab ${stage === 3 ? 'active' : ''}`}
          onClick={() => setStage(3)}
        >
          <Brain size={16} /> 3. Active Recall &amp; Blurting
        </button>
      </div>

      {/* STUFE 1: Micro-Lektion */}
      {stage === 1 && (
        <div className="stage-panel">
          <div className="card">
            <h3>Definition</h3>
            <p>{topic.definition}</p>
          </div>

          <div className="card intuition-card">
            <h3>Intuition (Von Null auf)</h3>
            <p>{topic.intuition}</p>
          </div>

          {topic.formulaLatex && (
            <div className="card">
              <h3>Zentrale Formel</h3>
              <MathBlock latex={topic.formulaLatex} />
            </div>
          )}

          {topic.codeExample && (
            <div className="card">
              <h3>Muster-Code (C)</h3>
              <CodeBlock code={topic.codeExample} />
            </div>
          )}

          <div className="grid-2">
            <div className="card checklist-card">
              <h3>
                <CheckCircle2 size={16} /> 1,0-Checkliste
              </h3>
              <ul>
                {topic.checklist.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="card pitfall-card">
              <h3>
                <AlertTriangle size={16} /> Typische Klausurfallen
              </h3>
              <ul>
                {topic.pitfalls.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="stage-footer">
            <button className="btn-primary" onClick={() => setStage(2)}>
              Weiter zu Stufe 2: Geführtes Rechnen &amp; Code →
            </button>
          </div>
        </div>
      )}

      {/* STUFE 2: Geführtes Rechnen & Programmieren */}
      {stage === 2 && (
        <div className="stage-panel">
          {topic.exercises.map((ex, idx) => {
            const h = hintLevel[ex.id] || 0;
            const sol = !!showSolution[ex.id];
            return (
              <div key={ex.id} className="card exercise-card">
                <div className="ex-header">
                  <span className="ex-badge">
                    Aufgabe {idx + 1} ·{' '}
                    {ex.type === 'code_tracing'
                      ? 'Code-Tracing'
                      : ex.type === 'code_fill'
                      ? 'Lückentext-Code'
                      : ex.type === 'calculation'
                      ? 'Rechenweg'
                      : 'Theorie'}
                  </span>
                </div>
                <p className="ex-prompt">{ex.prompt}</p>
                {ex.codeSnippet && <CodeBlock code={ex.codeSnippet} />}

                <label className="scratch-label">Dein Rechenweg / Notizfeld:</label>
                <textarea
                  className="scratch-area"
                  rows={3}
                  placeholder="Schreibe hier zuerst deinen eigenen Ansatz oder deine Ausgabe auf..."
                  value={scratchNotes[ex.id] || ''}
                  onChange={(e) =>
                    setScratchNotes((prev) => ({ ...prev, [ex.id]: e.target.value }))
                  }
                />

                <div className="ex-actions">
                  {h < 1 && (
                    <button
                      className="btn-secondary"
                      onClick={() => setHintLevel((p) => ({ ...p, [ex.id]: 1 }))}
                    >
                      <Lightbulb size={14} /> Hint 1 anzeigen
                    </button>
                  )}
                  {h === 1 && (
                    <button
                      className="btn-secondary"
                      onClick={() => setHintLevel((p) => ({ ...p, [ex.id]: 2 }))}
                    >
                      <Lightbulb size={14} /> Hint 2 anzeigen
                    </button>
                  )}
                  <button
                    className="btn-primary-outline"
                    onClick={() => setShowSolution((p) => ({ ...p, [ex.id]: !p[ex.id] }))}
                  >
                    {sol ? 'Musterlösung verbergen' : 'Musterlösung aufdecken'}
                  </button>
                </div>

                {h >= 1 && (
                  <div className="hint-box">
                    <strong>Hint 1:</strong> {ex.hint1}
                  </div>
                )}
                {h >= 2 && (
                  <div className="hint-box">
                    <strong>Hint 2:</strong> {ex.hint2}
                  </div>
                )}

                {sol && (
                  <div className="solution-box">
                    <strong>Kleinschrittige Musterlösung:</strong>
                    <ol>
                      {ex.solutionSteps.map((s, si) => (
                        <li key={si}>{s}</li>
                      ))}
                    </ol>
                    <div className="final-answer">
                      <strong>Endergebnis:</strong> <code>{ex.answer}</code>
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          <div className="stage-footer">
            <button className="btn-primary" onClick={() => setStage(3)}>
              Weiter zu Stufe 3: Active Recall &amp; Blurting →
            </button>
          </div>
        </div>
      )}

      {/* STUFE 3: Active Recall (SM-2) & Blurting */}
      {stage === 3 && (
        <div className="stage-panel">
          <div className="card">
            <h3>Smart-Flashcards (SM-2 Spaced Repetition)</h3>
            {topic.flashcards.map((fc) => {
              const isFlipped = !!flippedCard[fc.id];
              const sm2 = progress.sm2Cards[fc.id];
              return (
                <div key={fc.id} className="flashcard-box">
                  <div
                    className="flashcard-face"
                    onClick={() =>
                      setFlippedCard((p) => ({ ...p, [fc.id]: !p[fc.id] }))
                    }
                  >
                    <div className="fc-tag">
                      {isFlipped ? 'Antwort' : 'Frage (klicken zum Aufdecken)'}
                      {sm2 && <span className="fc-next">Nächste Wdh.: {sm2.nextReview}</span>}
                    </div>
                    <p className="fc-text">{isFlipped ? fc.back : fc.front}</p>
                  </div>

                  {isFlipped && (
                    <div className="sm2-buttons">
                      <button
                        className="sm2-btn q0"
                        onClick={() => onRateFlashcard(fc.id, 0)}
                      >
                        Gar nicht gewusst (1d)
                      </button>
                      <button
                        className="sm2-btn q2"
                        onClick={() => onRateFlashcard(fc.id, 2)}
                      >
                        Unsicher (1d)
                      </button>
                      <button
                        className="sm2-btn q4"
                        onClick={() => onRateFlashcard(fc.id, 4)}
                      >
                        Sicher
                      </button>
                      <button
                        className="sm2-btn q5"
                        onClick={() => onRateFlashcard(fc.id, 5)}
                      >
                        Perfekt
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="card">
            <h3>Blurting- &amp; Feynman-Check</h3>
            <p className="muted-label">
              Schreibe alle Konzepte, Formeln und Fallen zu diesem Thema aus dem Kopf auf,
              ohne nachzusehen. Danach kannst du deine Notiz direkt mit der Checkliste abgleichen.
            </p>
            <textarea
              className="scratch-area"
              rows={5}
              placeholder="Erkläre das Thema so einfach wie möglich aus dem Kopf..."
              value={blurtingInput}
              onChange={(e) => {
                setBlurtingInput(e.target.value);
                onSaveBlurting(topic.id, e.target.value);
              }}
            />
            <button
              className="btn-secondary"
              onClick={() => setShowBlurtingCompare((v) => !v)}
            >
              <RotateCw size={14} />{' '}
              {showBlurtingCompare
                ? 'Abgleich ausblenden'
                : 'Mit Muster-Checkliste abgleichen'}
            </button>

            {showBlurtingCompare && (
              <div className="grid-2" style={{ marginTop: 12 }}>
                <div className="card">
                  <h4>Dein Blurting</h4>
                  <p style={{ whiteSpace: 'pre-wrap' }}>
                    {blurtingInput || 'Noch nichts eingegeben.'}
                  </p>
                </div>
                <div className="card checklist-card">
                  <h4>Muster-Checkliste</h4>
                  <ul>
                    {topic.checklist.map((c, i) => (
                      <li key={i}>{c}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
