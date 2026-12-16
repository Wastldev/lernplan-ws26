import React, { useMemo, useState } from 'react';
import {
  Flame,
  Play,
  CheckCircle2,
  Circle,
  Clock,
  ArrowLeft,
  ArrowRight,
  PartyPopper,
  Coffee,
  FastForward,
  BookOpen,
} from 'lucide-react';
import {
  ModuleId,
  PlanItem,
  ScheduleDay,
  TopicLesson,
  UserProgress,
} from '../types/learning';
import { MODULES } from '../data/curriculum';
import { matchTopicForTitle } from './ScheduleView';

type SubjectKey = 'GP1' | 'MG1' | 'INF1';

const SUBJECT_ORDER: SubjectKey[] = ['GP1', 'MG1', 'INF1'];

const SUBJECT_COLORS: Record<SubjectKey, string> = {
  GP1: '#3b82f6',
  MG1: '#8b5cf6',
  INF1: '#10b981',
};

const ROADMAP_STEPS = [
  { key: 'step1', label: '1. Theorie-Card gelesen (Grundlagen verstehen)' },
  { key: 'step2', label: '2. Code-/Formel-Beispiel durchgearbeitet' },
  { key: 'step3', label: '3. Übungsaufgaben gelöst' },
  { key: 'step4', label: '4. Selbsttest & Mini-Quiz bestanden' },
] as const;

interface TodaySessionViewProps {
  todayPlanDay: ScheduleDay;
  todayPlanItems: PlanItem[];
  isSelectedToday: boolean;
  isTodayLocked: boolean;
  nextOpenDay: ScheduleDay | undefined;
  nextOpenItems: PlanItem[];
  progress: UserProgress;
  dueFlashcardsCount: number;
  moduleReadiness: Record<ModuleId, number>;
  daysUntilGP1: number;
  daysUntilMG1: number;
  daysUntilINF1: number;
  onBackToSchedule: () => void;
  onStartPlanItem: (item: PlanItem, topic: TopicLesson) => void;
  onToggleStepCheck: (itemId: string, stepKey: string) => void;
  onTogglePlanItemDone: (itemId: string) => void;
  onOpenModuleMap: (modId: ModuleId) => void;
}

export const TodaySessionView: React.FC<TodaySessionViewProps> = ({
  todayPlanDay,
  todayPlanItems,
  isSelectedToday,
  isTodayLocked,
  nextOpenDay,
  nextOpenItems,
  progress,
  dueFlashcardsCount,
  moduleReadiness,
  daysUntilGP1,
  daysUntilMG1,
  daysUntilINF1,
  onBackToSchedule,
  onStartPlanItem,
  onToggleStepCheck,
  onTogglePlanItemDone,
  onOpenModuleMap,
}) => {
  const stepChecks = progress.dailyStepChecks || {};
  const completedItems = progress.completedPlanItems || {};

  // Group today's items by subject
  const itemsBySubject = useMemo(() => {
    const map: Record<SubjectKey, PlanItem[]> = { GP1: [], MG1: [], INF1: [] };
    todayPlanItems.forEach((item) => {
      map[item.subject].push(item);
    });
    return map;
  }, [todayPlanItems]);

  const activeSubjects = useMemo(
    () => SUBJECT_ORDER.filter((s) => itemsBySubject[s].length > 0),
    [itemsBySubject]
  );

  const [selectedSubject, setSelectedSubject] = useState<SubjectKey>(
    () => activeSubjects[0] || 'GP1'
  );
  const [feierabendMode, setFeierabendMode] = useState(false);

  // Ensure selectedSubject is valid if schedule changes
  const currentSubject: SubjectKey = activeSubjects.includes(selectedSubject)
    ? selectedSubject
    : activeSubjects[0] || 'GP1';

  const isItemDone = (item: PlanItem) => {
    if (completedItems[item.id]) return true;
    return ROADMAP_STEPS.every((s) => !!stepChecks[`${item.id}:${s.key}`]);
  };

  const countDoneStepsForItem = (item: PlanItem) => {
    if (completedItems[item.id]) return ROADMAP_STEPS.length;
    return ROADMAP_STEPS.filter((s) => !!stepChecks[`${item.id}:${s.key}`]).length;
  };

  // Overall progress stats
  const totalSteps = todayPlanItems.length * ROADMAP_STEPS.length;
  const doneSteps = todayPlanItems.reduce(
    (acc, item) => acc + countDoneStepsForItem(item),
    0
  );
  const totalMinutes = todayPlanItems.reduce((acc, i) => acc + i.minutes, 0);
  const remainingMinutes = todayPlanItems.reduce((acc, item) => {
    const ratio = countDoneStepsForItem(item) / ROADMAP_STEPS.length;
    return acc + Math.round(item.minutes * (1 - ratio));
  }, 0);

  const overallPercent =
    totalSteps > 0 ? Math.round((doneSteps / totalSteps) * 100) : 0;

  const allDoneToday =
    !isTodayLocked &&
    todayPlanItems.length > 0 &&
    todayPlanItems.every((item) => isItemDone(item));

  const currentSubjectItems = itemsBySubject[currentSubject] || [];
  const isCurrentSubjectDone =
    currentSubjectItems.length > 0 &&
    currentSubjectItems.every((item) => isItemDone(item));

  const nextIncompleteSubject = activeSubjects.find(
    (subj) =>
      subj !== currentSubject &&
      itemsBySubject[subj].some((item) => !isItemDone(item))
  );

  return (
    <div className="dashboard">
      <div style={{ marginBottom: '12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
        <button
          className="btn-secondary"
          style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
          onClick={onBackToSchedule}
        >
          <ArrowLeft size={15} /> Zurück zum gesamten Lernplan
        </button>
        {!isTodayLocked && activeSubjects.length > 1 && (
          <span className="muted-label" style={{ fontSize: '0.85rem' }}>
            Freie Fachwahl: Klicke unten einfach auf das Fach, mit dem du starten möchtest.
          </span>
        )}
      </div>

      {/* 1. TAGES-FORTSCHRITTS-HEADER */}
      <section className="hero-card today-progress-hero">
        <div className="hero-left">
          <div className="hero-badges-row">
            <div className="streak-pill">
              <Flame size={15} /> {progress.streak} Tage Lern-Streak
            </div>
            {!isTodayLocked && todayPlanItems.length > 0 && (
              <span className="duration-pill">
                <Clock size={13} />{' '}
                {remainingMinutes > 0
                  ? `noch ca. ${remainingMinutes} Min. (von ${totalMinutes} Min.)`
                  : 'Tagespensum geschafft!'}
              </span>
            )}
          </div>

          <h1 className="today-focus-heading">
            {isSelectedToday
              ? `Heute (${todayPlanDay.date}): Dein Lerntag`
              : `Lerntag ${todayPlanDay.date}`}
          </h1>

          {!isTodayLocked && todayPlanItems.length > 0 ? (
            <>
              <div className="daily-progress-summary">
                <div className="daily-progress-text">
                  <strong>
                    Tagesziel: {doneSteps} von {totalSteps} Schritten erledigt
                  </strong>
                  <span>{overallPercent}%</span>
                </div>
                <div className="daily-progress-track">
                  <div
                    className="daily-progress-fill"
                    style={{
                      width: `${overallPercent}%`,
                      backgroundColor: allDoneToday ? 'var(--green)' : 'var(--accent)',
                    }}
                  />
                </div>
              </div>

              {/* Getrennte Mini-Fortschrittsbalken für GP1, MG1, INF1 */}
              <div className="subject-mini-bars">
                {activeSubjects.map((subj) => {
                  const items = itemsBySubject[subj];
                  const subjTotal = items.length * ROADMAP_STEPS.length;
                  const subjDone = items.reduce(
                    (a, it) => a + countDoneStepsForItem(it),
                    0
                  );
                  const pct =
                    subjTotal > 0 ? Math.round((subjDone / subjTotal) * 100) : 0;
                  return (
                    <div
                      key={subj}
                      className={`subject-mini-bar ${
                        currentSubject === subj ? 'active' : ''
                      }`}
                      onClick={() => setSelectedSubject(subj)}
                    >
                      <div className="smb-top">
                        <span>{subj}</span>
                        <span>
                          {subjDone}/{subjTotal}
                        </span>
                      </div>
                      <div className="smb-track">
                        <div
                          className="smb-fill"
                          style={{
                            width: `${pct}%`,
                            backgroundColor: SUBJECT_COLORS[subj],
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          ) : (
            <p className="muted-label">
              Fällige Spaced-Repetition-Karten: <strong>{dueFlashcardsCount}</strong>
            </p>
          )}
        </div>

        <div className="countdown-grid">
          <div className="cd-box">
            <span className="cd-days">{daysUntilGP1}d</span>
            <span className="cd-label">GP1 (16.01.)</span>
          </div>
          <div className="cd-box">
            <span className="cd-days">{daysUntilMG1}d</span>
            <span className="cd-label">MG1 (18.01.)</span>
          </div>
          <div className="cd-box">
            <span className="cd-days">{daysUntilINF1}d</span>
            <span className="cd-label">INF1 (28.01.)</span>
          </div>
        </div>
      </section>

      {/* 1b. KOMPAKTE ZUSAMMENFASSUNG ALLER HEUTIGEN THEMEN & FACHAUSWAHL */}
      {!isTodayLocked && todayPlanItems.length > 0 && (
        <section className="card" style={{ marginBottom: '20px' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '10px',
              marginBottom: '14px',
            }}
          >
            <div>
              <h2 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 650 }}>
                Heutige Themen auf einen Blick
              </h2>
              <p className="muted-label" style={{ margin: '2px 0 0', fontSize: '0.84rem' }}>
                {activeSubjects.length} Fächer · {todayPlanItems.length} Einheiten · ca. {totalMinutes} Min. gesamt
              </p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {activeSubjects.map((subj) => {
                const isSelected = currentSubject === subj;
                const subjItems = itemsBySubject[subj];
                const subjDoneCount = subjItems.filter((it) => isItemDone(it)).length;
                return (
                  <button
                    key={subj}
                    type="button"
                    className={isSelected ? 'btn-primary' : 'btn-secondary'}
                    style={{
                      padding: '5px 12px',
                      fontSize: '0.8rem',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                    }}
                    onClick={() => setSelectedSubject(subj)}
                  >
                    <span>{subj}</span>
                    <span style={{ opacity: 0.8, fontSize: '0.74rem' }}>
                      ({subjDoneCount}/{subjItems.length})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '10px',
            }}
          >
            {todayPlanItems.map((item) => {
              const matched = matchTopicForTitle(item.title, item.subject);
              const done = isItemDone(item);
              const stepsDone = countDoneStepsForItem(item);
              const statusLabel = done
                ? 'Erledigt'
                : stepsDone > 0
                ? `In Arbeit (${stepsDone}/4)`
                : 'Offen';
              return (
                <div
                  key={item.id}
                  style={{
                    background: 'var(--surface-2)',
                    border:
                      item.subject === currentSubject
                        ? '1px solid var(--accent)'
                        : '1px solid var(--border)',
                    borderRadius: '10px',
                    padding: '12px 14px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '6px',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '8px',
                    }}
                  >
                    <span className={`mini-subj ${item.subject.toLowerCase()}`}>
                      {item.subject}
                    </span>
                    <span
                      style={{
                        fontSize: '0.74rem',
                        fontWeight: 600,
                        color: done
                          ? 'var(--green)'
                          : stepsDone > 0
                          ? 'var(--accent)'
                          : 'var(--muted)',
                      }}
                    >
                      {statusLabel}
                    </span>
                  </div>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{item.title}</div>
                  <div className="muted-label" style={{ fontSize: '0.78rem' }}>
                    {matched.exercises.length} Aufgaben · {matched.flashcards.length} Karten · ca.{' '}
                    {item.minutes} Min.
                  </div>
                  <div style={{ marginTop: '4px', display: 'flex', justifyContent: 'flex-end' }}>
                    <button
                      type="button"
                      className="btn-secondary"
                      style={{
                        padding: '4px 10px',
                        fontSize: '0.78rem',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                      }}
                      onClick={() => onStartPlanItem(item, matched)}
                    >
                      <span>{done ? 'Wiederholen' : stepsDone > 0 ? 'Fortsetzen' : 'Starten'}</span>
                      <ArrowRight size={13} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 2. EINDEUTIGER ABSCHLUSS-SCREEN: TAGESZIEL KOMPLETT ERREICHT */}
      {allDoneToday && (
        <section className="card completion-banner">
          <div className="completion-header">
            <div className="completion-icon">
              <PartyPopper size={26} />
            </div>
            <div>
              <h2>Tagesziel komplett erreicht! 🎉</h2>
              <p className="muted-label" style={{ margin: '4px 0 0' }}>
                Du hast alle {todayPlanItems.length} geplanten Lernpakete (
                {activeSubjects.join(' · ')}) für heute abgeschlossen. Dein Lern-Streak
                steht bei <strong>{progress.streak} Tagen</strong>!
              </p>
            </div>
          </div>

          {feierabendMode ? (
            <div className="feierabend-note">
              <Coffee size={18} className="text-green" />
              <span>
                Verdienter Feierabend! Dein Gehirn festigt den Stoff jetzt im Schlaf. Bis
                morgen!
              </span>
            </div>
          ) : (
            <div className="completion-actions">
              <button
                className="btn-secondary"
                onClick={() => setFeierabendMode(true)}
              >
                <Coffee size={15} /> Feierabend machen
              </button>
              {nextOpenDay && nextOpenItems.length > 0 && (
                <button
                  className="btn-primary"
                  onClick={() => {
                    const first = nextOpenItems[0];
                    onStartPlanItem(
                      first,
                      matchTopicForTitle(first.title, first.subject)
                    );
                  }}
                >
                  <FastForward size={15} /> Freiwillig Stoff von morgen (
                  {nextOpenDay.date}) vorziehen →
                </button>
              )}
            </div>
          )}
        </section>
      )}

      {/* 3. FREIER TAG ODER FACH-SWITCHER + TAGES-ROADMAP */}
      {isTodayLocked ? (
        <section className="card">
          <div className="free-day-box">
            <h3>Heute ({todayPlanDay.date}) ist ein freier Tag</h3>
            <p className="muted-label">
              Alle heutigen Aufgaben wurden vor den Klausuren umverteilt. Genieße die
              Pause – oder ziehe freiwillig ein Paket von morgen vor:
            </p>
            {nextOpenDay && nextOpenItems.length > 0 && (
              <button
                className="btn-apple-subtle"
                onClick={() => {
                  const first = nextOpenItems[0];
                  onStartPlanItem(
                    first,
                    matchTopicForTitle(first.title, first.subject)
                  );
                }}
              >
                Freiwillig vorziehen ({nextOpenDay.date}) →
              </button>
            )}
          </div>
        </section>
      ) : todayPlanItems.length === 0 ? (
        <section className="card">
          <h3>Keine Pflichtpakete für heute ({todayPlanDay.date})</h3>
          <p className="muted-label">
            Nutze den Tag zur Erholung oder wiederhole fällige Flashcards in der
            Modul-Landkarte.
          </p>
        </section>
      ) : (
        <section className="today-workspace">
          {/* Apple Segmented Control: Fach-Switcher */}
          <div className="subject-switcher" role="tablist" aria-label="Heutige Fächer">
            {activeSubjects.map((subj) => {
              const items = itemsBySubject[subj];
              const subjTotal = items.length * ROADMAP_STEPS.length;
              const subjDone = items.reduce(
                (a, it) => a + countDoneStepsForItem(it),
                0
              );
              const subjComplete = subjDone === subjTotal && subjTotal > 0;

              return (
                <button
                  key={subj}
                  role="tab"
                  aria-selected={currentSubject === subj}
                  className={`subject-pill-btn ${
                    currentSubject === subj ? 'active' : ''
                  } ${subjComplete ? 'done' : ''}`}
                  onClick={() => setSelectedSubject(subj)}
                >
                  <span
                    className="subject-dot"
                    style={{ backgroundColor: SUBJECT_COLORS[subj] }}
                  />
                  <strong>{subj}</strong>
                  <span className="subject-count">
                    ({subjDone}/{subjTotal} erledigt)
                  </span>
                  {subjComplete && <CheckCircle2 size={15} className="text-green" />}
                </button>
              );
            })}
          </div>

          {/* Fach-Erfolg-Banner (wenn aktuelles Fach fertig, aber andere noch offen) */}
          {isCurrentSubjectDone && !allDoneToday && nextIncompleteSubject && (
            <div className="card subject-done-banner">
              <div className="subject-done-left">
                <CheckCircle2 size={20} className="text-green" />
                <div>
                  <strong>{currentSubject} für heute komplett erledigt!</strong>
                  <div className="muted-label">
                    Stark gemacht – wechsle jetzt direkt zum nächsten Fach.
                  </div>
                </div>
              </div>
              <button
                className="btn-primary"
                onClick={() => setSelectedSubject(nextIncompleteSubject)}
              >
                Weiter zum nächsten Fach heute ({nextIncompleteSubject}){' '}
                <ArrowRight size={15} />
              </button>
            </div>
          )}

          {/* Pakete & Abhakbare Tages-Roadmap für das gewählte Fach */}
          <div className="today-packages-list">
            {currentSubjectItems.map((item) => {
              const topic = matchTopicForTitle(item.title, item.subject);
              const done = isItemDone(item);

              return (
                <div
                  key={item.id}
                  className={`card today-package-card ${done ? 'package-done' : ''}`}
                >
                  <div className="package-card-top">
                    <div>
                      <div className="session-meta-row">
                        <span
                          className={`badge ${
                            item.subject === 'GP1'
                              ? 'badge-gp1'
                              : item.subject === 'MG1'
                              ? 'badge-mg1'
                              : 'badge-inf1'
                          }`}
                        >
                          {item.subject} · Kapitel {topic.chapter}
                        </span>
                        <span className="duration-pill">
                          <Clock size={12} /> ca. {item.minutes} Min.
                        </span>
                      </div>
                      <h3 className="package-title">{item.title}</h3>
                      <p className="muted-label" style={{ margin: '4px 0 0' }}>
                        {topic.learningGoal}
                      </p>
                    </div>

                    <div className="package-top-actions">
                      <button
                        className="btn-primary"
                        onClick={() => onStartPlanItem(item, topic)}
                      >
                        <Play size={15} /> Lektion starten
                      </button>
                      <button
                        className={`btn-done-toggle ${done ? 'done' : ''}`}
                        onClick={() => onTogglePlanItemDone(item.id)}
                      >
                        {done ? (
                          <>
                            <CheckCircle2 size={15} /> Erledigt
                          </>
                        ) : (
                          <>
                            <Circle size={15} /> Als erledigt markieren
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Sichtbare, abhakbare Tages-Roadmap */}
                  <div className="daily-roadmap-checklist">
                    {ROADMAP_STEPS.map((step) => {
                      const checked =
                        done || !!stepChecks[`${item.id}:${step.key}`];
                      return (
                        <button
                          key={step.key}
                          className={`roadmap-check-row ${checked ? 'checked' : ''}`}
                          onClick={() => onToggleStepCheck(item.id, step.key)}
                        >
                          {checked ? (
                            <CheckCircle2 size={16} className="text-green" />
                          ) : (
                            <Circle size={16} className="text-muted" />
                          )}
                          <span>{step.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 4. PRÜFUNGSREIFE JE MODUL (Direktsprung zur Modul-Landkarte) */}
      <section className="readiness-grid">
        {MODULES.map((m) => (
          <div
            key={m.id}
            className="card readiness-card"
            onClick={() => onOpenModuleMap(m.id)}
          >
            <div className="r-top">
              <span className={`badge ${m.badgeClass}`}>{m.shortName}</span>
              <strong>{moduleReadiness[m.id]}%</strong>
            </div>
            <div className="r-bar">
              <div
                className="r-fill"
                style={{
                  width: `${moduleReadiness[m.id]}%`,
                  backgroundColor: m.color,
                }}
              />
            </div>
            <span className="r-sub">
              <BookOpen size={11} style={{ verticalAlign: 'middle', marginRight: 4 }} />
              Klausur: {m.examLabel}
            </span>
          </div>
        ))}
      </section>
    </div>
  );
};
