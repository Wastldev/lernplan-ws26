import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  Code2,
  ClipboardList,
  Brain,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  RotateCw,
  Sparkles,
  Clock,
} from 'lucide-react';
import {
  Exercise,
  MasteryLevel,
  PlanItem,
  SM2Quality,
  TopicLesson,
  TutorContext,
  UserProgress,
} from '../types/learning';
import { MODULES } from '../data/curriculum';
import { resolveTopicForPlanItem } from './ScheduleView';
import { QUICK_ACTIONS } from '../utils/gemini';
import { MathBlock } from './MathBlock';
import { CodeBlock } from './CodeBlock';

interface LearningSessionProps {
  topic: TopicLesson;
  progress: UserProgress;
  prevTopic: TopicLesson | null;
  nextTopic: TopicLesson | null;
  onSelectTopic: (topic: TopicLesson) => void;
  onRateFlashcard: (cardId: string, quality: SM2Quality) => void;
  onSetMastery: (topicId: string, level: MasteryLevel) => void;
  onSaveBlurting: (topicId: string, text: string) => void;
  onBack: () => void;
  onGoToModule: () => void;
  onOpenTutor: (ctx: TutorContext, prompt?: string) => void;
  onUpdateTutorContext: (ctx: TutorContext) => void;
  onCompleteStep?: (stepNum: 1 | 2 | 3 | 4) => void;
  todayPlanItems?: PlanItem[];
  onSelectPlanItem?: (item: PlanItem, topic: TopicLesson) => void;
}

const STEP_LABELS: Record<1 | 2 | 3 | 4, string> = {
  1: 'Grundlagen verstehen',
  2: 'Code/Formel-Beispiel',
  3: 'Übungsaufgaben',
  4: 'Selbsttest',
};

export const LearningSession: React.FC<LearningSessionProps> = ({
  topic,
  progress,
  prevTopic,
  nextTopic,
  onSelectTopic,
  onRateFlashcard,
  onSetMastery,
  onSaveBlurting,
  onBack,
  onGoToModule,
  onOpenTutor,
  onUpdateTutorContext,
  onCompleteStep,
  todayPlanItems = [],
  onSelectPlanItem,
}) => {
  const [stage, setStage] = useState<1 | 2 | 3 | 4>(1);
  const [hintLevel, setHintLevel] = useState<Record<string, number>>({});
  const [showSolution, setShowSolution] = useState<Record<string, boolean>>({});
  const [scratchNotes, setScratchNotes] = useState<Record<string, string>>({});
  const [flippedCard, setFlippedCard] = useState<Record<string, boolean>>({});
  const [blurtingInput, setBlurtingInput] = useState(
    progress.blurtingNotes[topic.id] || ''
  );
  const [showBlurtingCompare, setShowBlurtingCompare] = useState(false);

  const modMeta = MODULES.find((m) => m.id === topic.module);
  const moduleName = modMeta?.shortName || topic.module.toUpperCase();
  const currentMastery = progress.topicMastery[topic.id] || 'red';

  // Reset stage & blurting input when topic changes
  useEffect(() => {
    setStage(1);
    setBlurtingInput(progress.blurtingNotes[topic.id] || '');
    setShowBlurtingCompare(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [topic.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const buildContext = (exercise?: Exercise): TutorContext => ({
    moduleName,
    topicTitle: topic.title,
    chapter: topic.chapter,
    stepLabel: `Schritt ${stage} von 4: ${STEP_LABELS[stage]}`,
    definition: topic.definition,
    intuition: topic.intuition,
    formulaLatex: topic.formulaLatex,
    codeExample: topic.codeExample,
    exercise,
    userAttempt: exercise ? scratchNotes[exercise.id] : undefined,
  });

  // Keep global tutor context synced with current topic & step
  useEffect(() => {
    onUpdateTutorContext(buildContext());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [topic.id, stage]);

  const todaySubjects = Array.from(new Set(todayPlanItems.map((it) => it.subject)));

  return (
    <div className="session-container">
      {/* Schneller Fach- & Tageswechsel direkt aus der Lerneinheit */}
      {todaySubjects.length > 0 && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '8px',
            marginBottom: '12px',
            padding: '8px 12px',
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: '10px',
          }}
        >
          <button
            type="button"
            className="btn-secondary"
            style={{
              padding: '4px 10px',
              fontSize: '0.8rem',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
            }}
            onClick={onBack}
          >
            <ArrowLeft size={14} /> Tagesübersicht
          </button>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
            <span className="muted-label" style={{ fontSize: '0.78rem' }}>
              Fach wechseln:
            </span>
            {todaySubjects.map((subj) => {
              const isCurrent =
                (subj === 'GP1' && topic.module === 'gp1') ||
                (subj === 'INF1' && topic.module === 'inf1') ||
                (subj === 'MG1' && topic.module.startsWith('mg1'));
              return (
                <button
                  key={subj}
                  type="button"
                  className={isCurrent ? 'btn-primary' : 'btn-secondary'}
                  style={{ padding: '4px 10px', fontSize: '0.78rem' }}
                  onClick={() => {
                    const targetItem = todayPlanItems.find((it) => it.subject === subj);
                    if (targetItem && onSelectPlanItem) {
                      onSelectPlanItem(targetItem, resolveTopicForPlanItem(targetItem));
                    } else if (targetItem) {
                      onSelectTopic(resolveTopicForPlanItem(targetItem));
                    }
                  }}
                >
                  {subj}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Breadcrumb-Navigation */}
      <nav className="breadcrumb-bar" aria-label="Breadcrumb">
        <button className="breadcrumb-link" onClick={onBack}>
          Übersicht
        </button>
        <ChevronRight size={14} className="breadcrumb-sep" />
        <button className="breadcrumb-link" onClick={onGoToModule}>
          {moduleName}
        </button>
        <ChevronRight size={14} className="breadcrumb-sep" />
        <span className="breadcrumb-current">
          Kapitel {topic.chapter}: {topic.title}
        </span>
        <ChevronRight size={14} className="breadcrumb-sep" />
        <span className="breadcrumb-step">
          Schritt {stage}: {STEP_LABELS[stage]}
        </span>
      </nav>

      <div className="session-header">
        <button className="btn-ghost" onClick={onBack}>
          <ArrowLeft size={16} /> Zurück
        </button>

        <div className="session-header-right">
          <button
            className="btn-tutor-trigger"
            onClick={() => onOpenTutor(buildContext())}
          >
            <Sparkles size={15} /> KI-Tutor fragen
          </button>

          <div className="mastery-pills">
            <span className="muted-label">Status:</span>
            {(['red', 'yellow', 'green'] as MasteryLevel[]).map((lvl) => (
              <button
                key={lvl}
                className={`mastery-pill ${lvl} ${currentMastery === lvl ? 'active' : ''}`}
                onClick={() => onSetMastery(topic.id, lvl)}
              >
                {lvl === 'red' ? 'Rot' : lvl === 'yellow' ? 'Gelb' : 'Grün (1,0)'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Titel, Lernziel & Dauer */}
      <div className="session-title-block">
        <div className="session-meta-row">
          <span className={`badge ${modMeta?.badgeClass || ''}`}>
            {moduleName} · Kapitel {topic.chapter}
          </span>
          <span className="duration-pill">
            <Clock size={13} /> ca. {topic.estimatedMinutes} Min.
          </span>
        </div>
        <h2>{topic.title}</h2>
        <p className="learning-goal-text">{topic.learningGoal}</p>
        {topic.prerequisite && (
          <div
            style={{
              marginTop: '8px',
              display: 'inline-block',
              fontSize: '0.79rem',
              color: 'var(--muted)',
              background: 'var(--surface-2)',
              border: '1px solid var(--border)',
              borderRadius: '6px',
              padding: '4px 10px',
            }}
          >
            Aufbau-Reihenfolge: {topic.prerequisite}
          </div>
        )}
      </div>

      {/* 4-Stufen-Stepper */}
      <div className="stepper-header">
        <span className="stepper-counter">
          Schritt {stage} von 4: <strong>{STEP_LABELS[stage]}</strong>
        </span>
        <div className="stepper-progress-track">
          <div
            className="stepper-progress-fill"
            style={{ width: `${(stage / 4) * 100}%` }}
          />
        </div>
      </div>

      <div className="stage-tabs stage-tabs-4">
        <button
          className={`stage-tab ${stage === 1 ? 'active' : ''} ${stage > 1 ? 'done' : ''}`}
          onClick={() => setStage(1)}
        >
          <span className="step-num">1</span>
          <BookOpen size={15} /> Grundlagen verstehen
        </button>
        <button
          className={`stage-tab ${stage === 2 ? 'active' : ''} ${stage > 2 ? 'done' : ''}`}
          onClick={() => setStage(2)}
        >
          <span className="step-num">2</span>
          <Code2 size={15} /> Code/Formel-Beispiel
        </button>
        <button
          className={`stage-tab ${stage === 3 ? 'active' : ''} ${stage > 3 ? 'done' : ''}`}
          onClick={() => setStage(3)}
        >
          <span className="step-num">3</span>
          <ClipboardList size={15} /> Übungsaufgaben ({topic.exercises.length})
        </button>
        <button
          className={`stage-tab ${stage === 4 ? 'active' : ''}`}
          onClick={() => setStage(4)}
        >
          <span className="step-num">4</span>
          <Brain size={15} /> Selbsttest
        </button>
      </div>

      {/* SCHRITT 1: Grundlagen verstehen */}
      {stage === 1 && (
        <div className="stage-panel">
          <div className="card">
            <h3>Definition</h3>
            <p>{topic.definition}</p>
          </div>

          <div className="card intuition-card">
            <h3>Intuition (Von Null auf)</h3>
            <p>{topic.intuition}</p>
            <div className="inline-tutor-actions">
              <button
                className="tutor-chip"
                onClick={() =>
                  onOpenTutor(buildContext(), QUICK_ACTIONS[0].prompt)
                }
              >
                <Sparkles size={13} /> Erkläre mir das einfacher (ab null)
              </button>
            </div>
          </div>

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
            <div />
            <button
              className="btn-primary"
              onClick={() => {
                onCompleteStep?.(1);
                setStage(2);
              }}
            >
              Weiter zu Schritt 2: Code/Formel-Beispiel →
            </button>
          </div>
        </div>
      )}

      {/* SCHRITT 2: Code/Formel-Beispiel */}
      {stage === 2 && (
        <div className="stage-panel">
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

          {!topic.formulaLatex && !topic.codeExample && (
            <div className="card">
              <h3>Kernkonzept im Überblick</h3>
              <p>{topic.intuition}</p>
            </div>
          )}

          <div className="card tutor-help-banner">
            <div>
              <strong>Unsicher beim Beispiel?</strong>
              <p className="muted-label" style={{ margin: '4px 0 0' }}>
                Lass dir jede Zeile Code oder jeden Rechenschritt direkt vom Gemini KI-Tutor
                erklären.
              </p>
            </div>
            <div className="inline-tutor-actions" style={{ marginTop: 0 }}>
              <button
                className="tutor-chip"
                onClick={() =>
                  onOpenTutor(
                    buildContext(),
                    'Erkläre mir das Code-/Formel-Beispiel aus diesem Kapitel Zeile für Zeile bzw. Schritt für Schritt so einfach wie möglich.'
                  )
                }
              >
                <Sparkles size={13} /> Beispiel Schritt für Schritt erklären
              </button>
            </div>
          </div>

          <div className="stage-footer">
            <button className="btn-secondary" onClick={() => setStage(1)}>
              ← Zurück zu Schritt 1
            </button>
            <button
              className="btn-primary"
              onClick={() => {
                onCompleteStep?.(2);
                setStage(3);
              }}
            >
              Weiter zu Schritt 3: Übungsaufgaben →
            </button>
          </div>
        </div>
      )}

      {/* SCHRITT 3: Übungsaufgaben */}
      {stage === 3 && (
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

                <label className="scratch-label">Dein Rechenweg / Code-Ansatz:</label>
                <textarea
                  className="scratch-area"
                  rows={3}
                  placeholder="Schreibe hier zuerst deinen eigenen Ansatz oder Code auf..."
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
                      <Lightbulb size={14} /> Hint 1
                    </button>
                  )}
                  {h === 1 && (
                    <button
                      className="btn-secondary"
                      onClick={() => setHintLevel((p) => ({ ...p, [ex.id]: 2 }))}
                    >
                      <Lightbulb size={14} /> Hint 2
                    </button>
                  )}
                  <button
                    className="btn-primary-outline"
                    onClick={() => setShowSolution((p) => ({ ...p, [ex.id]: !p[ex.id] }))}
                  >
                    {sol ? 'Musterlösung verbergen' : 'Musterlösung aufdecken'}
                  </button>
                </div>

                {/* Direkte KI-Tutor Quick-Actions pro Aufgabe */}
                <div className="inline-tutor-actions">
                  {QUICK_ACTIONS.map((qa) => (
                    <button
                      key={qa.id}
                      className="tutor-chip"
                      onClick={() => onOpenTutor(buildContext(ex), qa.prompt)}
                    >
                      <Sparkles size={12} /> {qa.label}
                    </button>
                  ))}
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
            <button className="btn-secondary" onClick={() => setStage(2)}>
              ← Zurück zu Schritt 2
            </button>
            <button
              className="btn-primary"
              onClick={() => {
                onCompleteStep?.(3);
                setStage(4);
              }}
            >
              Weiter zu Schritt 4: Selbsttest →
            </button>
          </div>
        </div>
      )}

      {/* SCHRITT 4: Selbsttest (Active Recall & Blurting) */}
      {stage === 4 && (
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

          <div className="stage-footer">
            <button className="btn-secondary" onClick={() => setStage(3)}>
              ← Zurück zu Schritt 3
            </button>
            <button
              className="btn-primary"
              onClick={() => {
                onCompleteStep?.(4);
                onSetMastery(topic.id, 'green');
              }}
            >
              <CheckCircle2 size={16} /> Kapitel als 1,0-ready markieren
            </button>
          </div>
        </div>
      )}

      {/* Chronologische Themen-Navigation: Vorheriges / Nächstes Thema */}
      <div className="topic-linear-nav">
        {prevTopic ? (
          <button
            className="linear-nav-btn"
            onClick={() => onSelectTopic(prevTopic)}
          >
            <ArrowLeft size={16} />
            <div>
              <span className="linear-nav-label">Vorheriges Thema</span>
              <strong>
                Kapitel {prevTopic.chapter}: {prevTopic.title}
              </strong>
            </div>
          </button>
        ) : (
          <div />
        )}

        {nextTopic ? (
          <button
            className="linear-nav-btn next"
            onClick={() => onSelectTopic(nextTopic)}
          >
            <div>
              <span className="linear-nav-label">Nächstes Thema</span>
              <strong>
                Kapitel {nextTopic.chapter}: {nextTopic.title}
              </strong>
            </div>
            <ArrowRight size={16} />
          </button>
        ) : (
          <div />
        )}
      </div>
    </div>
  );
};
