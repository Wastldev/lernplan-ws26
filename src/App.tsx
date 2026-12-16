import React, { useEffect, useMemo, useState } from 'react';
import {
  Flame,
  BookOpen,
  Swords,
  CalendarDays,
  Sun,
  Moon,
  Sparkles,
  CheckCircle2,
  Lock,
  Settings,
  CircleDot,
} from 'lucide-react';
import { CURRICULUM, MODULES } from './data/curriculum';
import rawDays from '../data/days.json';
import {
  MasteryLevel,
  ModuleId,
  PlanItem,
  ScheduleDay,
  SM2Quality,
  TopicLesson,
  TutorContext,
  UserProgress,
} from './types/learning';
import {
  calculateSM2,
  getTodayISO,
  loadProgress,
  saveProgress,
  updateStreak,
} from './utils/sm2';
import {
  buildInitialSchedule,
  lockAndRedistribute,
  movePlanItem,
  parseDateToISO,
  rebalanceAll,
  unlockAndRestore,
} from './utils/scheduler';
import { getGeminiApiKey } from './utils/gemini';
import { LearningSession } from './components/LearningSession';
import { ExamArena } from './components/ExamArena';
import { ScheduleView } from './components/ScheduleView';
import { GeminiTutorSidebar } from './components/GeminiTutorSidebar';
import { SettingsModal } from './components/SettingsModal';
import { TodaySessionView } from './components/TodaySessionView';

type NavTab = 'today' | 'modules' | 'arena' | 'schedule';

function daysUntil(targetISO: string): number {
  const today = new Date(getTodayISO() + 'T00:00:00');
  const target = new Date(targetISO + 'T00:00:00');
  return Math.max(0, Math.ceil((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)));
}

export const App: React.FC = () => {
  const [tab, setTab] = useState<NavTab>('schedule');
  const [selectedDateKey, setSelectedDateKey] = useState<string | null>(null);
  const [dark, setDark] = useState(true);
  const [progress, setProgress] = useState<UserProgress>(() => updateStreak(loadProgress()));
  const [activeTopic, setActiveTopic] = useState<TopicLesson | null>(null);
  const [activePlanItemId, setActivePlanItemId] = useState<string | null>(null);
  const [moduleFilter, setModuleFilter] = useState<ModuleId | 'all'>('all');
  const [undoState, setUndoState] = useState<{
    id: number;
    label: string;
    details?: { subject: string; title: string; toDate: string }[];
    unplaceableCount?: number;
    scheduleItems: Record<string, PlanItem[]>;
    lockedDays: Record<string, boolean>;
  } | null>(null);

  // Gemini KI-Tutor & Einstellungen State
  const [apiKey, setApiKey] = useState<string>(() => getGeminiApiKey());
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [tutorOpen, setTutorOpen] = useState(false);
  const [tutorContext, setTutorContext] = useState<TutorContext | null>(null);
  const [pendingPrompt, setPendingPrompt] = useState<{ id: number; text: string } | null>(
    null
  );

  const daysList = rawDays as unknown as ScheduleDay[];
  const scheduleItems = useMemo(
    () => progress.scheduleItems || buildInitialSchedule(daysList),
    [progress.scheduleItems, daysList]
  );

  const showUndo = (
    label: string,
    prevSchedule: Record<string, PlanItem[]>,
    prevLocked: Record<string, boolean>,
    details?: { subject: string; title: string; toDate: string }[],
    unplaceableCount?: number
  ) => {
    const id = Date.now();
    setUndoState({
      id,
      label,
      details,
      unplaceableCount,
      scheduleItems: prevSchedule,
      lockedDays: prevLocked,
    });
    const timeoutMs = details && details.length > 0 ? 12000 : 5000;
    setTimeout(() => {
      setUndoState((cur) => (cur?.id === id ? null : cur));
    }, timeoutMs);
  };

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    document.body.classList.toggle('light-mode', !dark);
  }, [dark]);

  const todayISO = getTodayISO();

  const dueFlashcards = useMemo(() => {
    const allCards = CURRICULUM.flatMap((t) => t.flashcards);
    return allCards.filter((fc) => {
      const state = progress.sm2Cards[fc.id];
      return !state || state.nextReview <= todayISO;
    });
  }, [progress.sm2Cards, todayISO]);

  const moduleReadiness = useMemo(() => {
    const map: Record<ModuleId, number> = {
      gp1: 0,
      mg1_algebra: 0,
      mg1_analysis: 0,
      mg1_mue: 0,
      inf1: 0,
    };
    MODULES.forEach((m) => {
      const topics = CURRICULUM.filter((t) => t.module === m.id);
      if (topics.length === 0) return;
      const score = topics.reduce((acc, t) => {
        const lvl = progress.topicMastery[t.id] || 'red';
        return acc + (lvl === 'green' ? 100 : lvl === 'yellow' ? 50 : 10);
      }, 0);
      map[m.id] = Math.round(score / topics.length);
    });
    return map;
  }, [progress.topicMastery]);

  const handleRateFlashcard = (cardId: string, quality: SM2Quality) => {
    setProgress((prev) => ({
      ...prev,
      sm2Cards: {
        ...prev.sm2Cards,
        [cardId]: calculateSM2(prev.sm2Cards[cardId], quality),
      },
    }));
  };

  const handleSetMastery = (topicId: string, level: MasteryLevel) => {
    setProgress((prev) => ({
      ...prev,
      topicMastery: {
        ...prev.topicMastery,
        [topicId]: level,
      },
    }));
  };

  const handleSaveBlurting = (topicId: string, text: string) => {
    setProgress((prev) => ({
      ...prev,
      blurtingNotes: {
        ...prev.blurtingNotes,
        [topicId]: text,
      },
    }));
  };

  const handleToggleDay = (dateKey: string) => {
    setProgress((prev) => {
      const nextDone = !prev.completedDays[dateKey];
      const dayItems = (prev.scheduleItems || scheduleItems)[dateKey] || [];
      const nextCompletedItems = { ...(prev.completedPlanItems || {}) };
      const nextStepChecks = { ...(prev.dailyStepChecks || {}) };
      dayItems.forEach((it) => {
        nextCompletedItems[it.id] = nextDone;
        ['step1', 'step2', 'step3', 'step4'].forEach((sk) => {
          nextStepChecks[`${it.id}:${sk}`] = nextDone;
        });
      });
      return {
        ...prev,
        completedDays: {
          ...prev.completedDays,
          [dateKey]: nextDone,
        },
        completedPlanItems: nextCompletedItems,
        dailyStepChecks: nextStepChecks,
      };
    });
  };

  const syncTodayCompletion = (
    nextCompletedItems: Record<string, boolean>,
    nextStepChecks: Record<string, boolean>,
    prevCompletedDays: Record<string, boolean>
  ) => {
    const items = scheduleItems[activePlanDay.date] || [];
    if (items.length === 0) return prevCompletedDays;
    const allDone = items.every(
      (it) =>
        !!nextCompletedItems[it.id] ||
        ['step1', 'step2', 'step3', 'step4'].every((sk) => !!nextStepChecks[`${it.id}:${sk}`])
    );
    return {
      ...prevCompletedDays,
      [activePlanDay.date]: allDone,
    };
  };

  const handleToggleStepCheck = (itemId: string, stepKey: string) => {
    setProgress((prev) => {
      const prevSteps = prev.dailyStepChecks || {};
      const prevItems = prev.completedPlanItems || {};
      const fullKey = `${itemId}:${stepKey}`;
      const wasDone = !!prevItems[itemId] || !!prevSteps[fullKey];
      const nextSteps = { ...prevSteps };
      const nextItems = { ...prevItems };

      if (prevItems[itemId] && wasDone) {
        // Unchecking one step from a fully-done item
        ['step1', 'step2', 'step3', 'step4'].forEach((sk) => {
          nextSteps[`${itemId}:${sk}`] = sk !== stepKey;
        });
        nextItems[itemId] = false;
      } else {
        nextSteps[fullKey] = !wasDone;
        const all4 = ['step1', 'step2', 'step3', 'step4'].every(
          (sk) => !!nextSteps[`${itemId}:${sk}`]
        );
        nextItems[itemId] = all4;
      }

      return {
        ...prev,
        dailyStepChecks: nextSteps,
        completedPlanItems: nextItems,
        completedDays: syncTodayCompletion(nextItems, nextSteps, prev.completedDays),
      };
    });
  };

  const handleTogglePlanItemDone = (itemId: string) => {
    setProgress((prev) => {
      const prevItems = prev.completedPlanItems || {};
      const prevSteps = prev.dailyStepChecks || {};
      const currentlyDone =
        !!prevItems[itemId] ||
        ['step1', 'step2', 'step3', 'step4'].every((sk) => !!prevSteps[`${itemId}:${sk}`]);
      const nextDone = !currentlyDone;
      const nextItems = { ...prevItems, [itemId]: nextDone };
      const nextSteps = { ...prevSteps };
      ['step1', 'step2', 'step3', 'step4'].forEach((sk) => {
        nextSteps[`${itemId}:${sk}`] = nextDone;
      });
      return {
        ...prev,
        completedPlanItems: nextItems,
        dailyStepChecks: nextSteps,
        completedDays: syncTodayCompletion(nextItems, nextSteps, prev.completedDays),
      };
    });
  };

  const handleCompleteSessionStep = (stepNum: 1 | 2 | 3 | 4) => {
    if (!activePlanItemId) return;
    setProgress((prev) => {
      const nextSteps = {
        ...(prev.dailyStepChecks || {}),
        [`${activePlanItemId}:step${stepNum}`]: true,
      };
      const all4 = ['step1', 'step2', 'step3', 'step4'].every(
        (sk) => !!nextSteps[`${activePlanItemId}:${sk}`]
      );
      const nextItems = {
        ...(prev.completedPlanItems || {}),
        ...(all4 ? { [activePlanItemId]: true } : {}),
      };
      return {
        ...prev,
        dailyStepChecks: nextSteps,
        completedPlanItems: nextItems,
        completedDays: syncTodayCompletion(nextItems, nextSteps, prev.completedDays),
      };
    });
  };

  const handleLockDay = (dateKey: string) => {
    const prevSched = scheduleItems;
    const prevLocked = progress.lockedDays || {};
    const { nextSchedule, nextLocked, redistributed, unplaceableCount } = lockAndRedistribute(
      daysList,
      prevSched,
      prevLocked,
      dateKey
    );
    const details = redistributed.map((r) => ({
      subject: r.item.subject,
      title: r.item.title,
      toDate: r.toDate,
    }));
    showUndo(
      details.length > 0
        ? `Tag ${dateKey} gesperrt – ${details.length} ${details.length === 1 ? 'Thema' : 'Themen'} neu verteilt:`
        : `Tag ${dateKey} als lernfrei gesperrt`,
      prevSched,
      prevLocked,
      details,
      unplaceableCount
    );
    setProgress((prev) => ({
      ...prev,
      scheduleItems: nextSchedule,
      lockedDays: nextLocked,
    }));
  };

  const handleUnlockDay = (dateKey: string) => {
    const prevSched = scheduleItems;
    const prevLocked = progress.lockedDays || {};
    const { nextSchedule, nextLocked } = unlockAndRestore(
      daysList,
      prevSched,
      prevLocked,
      dateKey
    );
    showUndo(`Tag ${dateKey} wiederhergestellt`, prevSched, prevLocked);
    setProgress((prev) => ({
      ...prev,
      scheduleItems: nextSchedule,
      lockedDays: nextLocked,
    }));
  };

  const handleMoveItem = (itemId: string, fromDate: string, toDate: string) => {
    const prevSched = scheduleItems;
    const prevLocked = progress.lockedDays || {};
    const nextSchedule = movePlanItem(prevSched, itemId, fromDate, toDate);
    showUndo(`Paket auf ${toDate} verschoben`, prevSched, prevLocked);
    setProgress((prev) => ({
      ...prev,
      scheduleItems: nextSchedule,
    }));
  };

  const handleRebalance = () => {
    const prevSched = scheduleItems;
    const prevLocked = progress.lockedDays || {};
    const nextSchedule = rebalanceAll(
      daysList,
      prevSched,
      prevLocked,
      progress.completedDays || {}
    );
    showUndo('Plan neu ausbalanciert', prevSched, prevLocked);
    setProgress((prev) => ({
      ...prev,
      scheduleItems: nextSchedule,
    }));
  };

  const handleResetSchedule = () => {
    const prevSched = scheduleItems;
    const prevLocked = progress.lockedDays || {};
    showUndo('Standardplan wiederhergestellt', prevSched, prevLocked);
    setProgress((prev) => ({
      ...prev,
      scheduleItems: buildInitialSchedule(daysList),
      lockedDays: {},
    }));
  };

  const todayPlanDay = useMemo(() => {
    return daysList.find((d) => parseDateToISO(d.date) === todayISO) || daysList[0];
  }, [daysList, todayISO]);

  const activePlanDay = useMemo(() => {
    if (!selectedDateKey) return todayPlanDay;
    return daysList.find((d) => d.date === selectedDateKey) || todayPlanDay;
  }, [daysList, selectedDateKey, todayPlanDay]);

  const isSelectedToday = activePlanDay.date === todayPlanDay.date;
  const isTodayLocked = !!(progress.lockedDays || {})[activePlanDay.date];
  const todayPlanItems = scheduleItems[activePlanDay.date] || [];
  const nextOpenDay = useMemo(() => {
    return daysList.find(
      (d) =>
        d.date !== activePlanDay.date &&
        !(progress.lockedDays || {})[d.date] &&
        (scheduleItems[d.date] || []).length > 0
    );
  }, [daysList, activePlanDay.date, progress.lockedDays, scheduleItems]);

  const handleOpenDay = (dateKey: string) => {
    setSelectedDateKey(dateKey);
    setActiveTopic(null);
    setTab('today');
  };

  // Vorheriges & Nächstes Thema im chronologischen Modul-Pfad
  const { prevTopic, nextTopic } = useMemo(() => {
    if (!activeTopic) return { prevTopic: null, nextTopic: null };
    const idx = CURRICULUM.findIndex((t) => t.id === activeTopic.id);
    return {
      prevTopic: idx > 0 ? CURRICULUM[idx - 1] : null,
      nextTopic: idx >= 0 && idx < CURRICULUM.length - 1 ? CURRICULUM[idx + 1] : null,
    };
  }, [activeTopic]);

  const handleOpenTutor = (ctx: TutorContext, prompt?: string) => {
    setTutorContext(ctx);
    setTutorOpen(true);
    if (prompt) {
      setPendingPrompt({ id: Date.now(), text: prompt });
    }
  };

  return (
    <div className="app-shell">
      {/* Top-Leiste mit Navigation, KI-Tutor & Einstellungen */}
      <header className="topbar">
        <div
          className="brand"
          onClick={() => {
            setActiveTopic(null);
            setTab('schedule');
          }}
        >
          <Sparkles size={18} className="text-accent" />
          <span>THI 1,0 Lern-App</span>
        </div>

        <nav className="main-nav">
          <button
            className={`nav-btn ${tab === 'schedule' && !activeTopic ? 'active' : ''}`}
            onClick={() => {
              setActiveTopic(null);
              setTab('schedule');
            }}
          >
            <CalendarDays size={15} /> Lernplan
          </button>
          <button
            className={`nav-btn ${tab === 'today' && !activeTopic ? 'active' : ''}`}
            onClick={() => {
              setSelectedDateKey(todayPlanDay.date);
              setActiveTopic(null);
              setTab('today');
            }}
          >
            <Flame size={15} /> Heute lernen
          </button>
          <button
            className={`nav-btn ${tab === 'modules' && !activeTopic ? 'active' : ''}`}
            onClick={() => {
              setActiveTopic(null);
              setTab('modules');
            }}
          >
            <BookOpen size={15} /> Modul-Landkarte
          </button>
          <button
            className={`nav-btn ${tab === 'arena' && !activeTopic ? 'active' : ''}`}
            onClick={() => {
              setActiveTopic(null);
              setTab('arena');
            }}
          >
            <Swords size={15} /> Prüfungs-Arena
          </button>
        </nav>

        <div className="topbar-right">
          <button
            className={`tutor-top-btn ${tutorOpen ? 'active' : ''}`}
            onClick={() => setTutorOpen((v) => !v)}
            title="Gemini KI-Tutor öffnen"
          >
            <Sparkles size={15} />
            <span>KI-Tutor</span>
          </button>
          <button
            className="icon-btn"
            onClick={() => setSettingsOpen(true)}
            title="Einstellungen & Gemini API-Key"
          >
            <Settings size={16} />
          </button>
          <button
            className="icon-btn"
            onClick={() => setDark((d) => !d)}
            title="Dark/Light Mode umschalten"
          >
            {dark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>
      </header>

      <main className="main-content">
        {activeTopic ? (
          <LearningSession
            topic={activeTopic}
            progress={progress}
            prevTopic={prevTopic}
            nextTopic={nextTopic}
            onSelectTopic={(t) => setActiveTopic(t)}
            onRateFlashcard={handleRateFlashcard}
            onSetMastery={handleSetMastery}
            onSaveBlurting={handleSaveBlurting}
            onBack={() => setActiveTopic(null)}
            onGoToModule={() => {
              setModuleFilter(activeTopic.module);
              setActiveTopic(null);
              setTab('modules');
            }}
            onOpenTutor={handleOpenTutor}
            onUpdateTutorContext={setTutorContext}
            onCompleteStep={handleCompleteSessionStep}
            todayPlanItems={todayPlanItems}
            onSelectPlanItem={(item, nextT) => {
              setActivePlanItemId(item.id);
              setActiveTopic(nextT);
            }}
          />
        ) : (
          <>
            {/* TAB 1: HEUTE LERNEN (Fach-Switcher, Tages-Roadmap & Abschluss-Signal) */}
            {tab === 'today' && (
              <TodaySessionView
                todayPlanDay={activePlanDay}
                todayPlanItems={todayPlanItems}
                isSelectedToday={isSelectedToday}
                isTodayLocked={isTodayLocked}
                nextOpenDay={nextOpenDay}
                nextOpenItems={nextOpenDay ? scheduleItems[nextOpenDay.date] || [] : []}
                onBackToSchedule={() => setTab('schedule')}
                progress={progress}
                dueFlashcardsCount={dueFlashcards.length}
                moduleReadiness={moduleReadiness}
                daysUntilGP1={daysUntil('2027-01-16')}
                daysUntilMG1={daysUntil('2027-01-18')}
                daysUntilINF1={daysUntil('2027-01-28')}
                onStartPlanItem={(item, topic) => {
                  setActivePlanItemId(item.id);
                  setActiveTopic(topic);
                }}
                onToggleStepCheck={handleToggleStepCheck}
                onTogglePlanItemDone={handleTogglePlanItemDone}
                onOpenModuleMap={(modId) => {
                  setModuleFilter(modId);
                  setTab('modules');
                }}
              />
            )}

            {/* TAB 2: MODUL-LANDKARTE (Chronologischer Lernpfad mit Schloss-/Häkchen-Status) */}
            {tab === 'modules' && (
              <div className="module-map-wrapper">
                <div className="filter-bar">
                  <button
                    className={`filter-pill ${moduleFilter === 'all' ? 'active' : ''}`}
                    onClick={() => setModuleFilter('all')}
                  >
                    Alle Module ({CURRICULUM.length} Kapitel)
                  </button>
                  {MODULES.map((m) => (
                    <button
                      key={m.id}
                      className={`filter-pill ${moduleFilter === m.id ? 'active' : ''}`}
                      onClick={() => setModuleFilter(m.id)}
                    >
                      {m.shortName}
                    </button>
                  ))}
                </div>

                {MODULES.filter((m) => moduleFilter === 'all' || m.id === moduleFilter).map(
                  (mod) => {
                    const modTopics = CURRICULUM.filter((t) => t.module === mod.id).sort(
                      (a, b) => a.chapter - b.chapter
                    );
                    const firstIncompleteIdx = modTopics.findIndex(
                      (t) => (progress.topicMastery[t.id] || 'red') !== 'green'
                    );
                    const completedCount = modTopics.filter(
                      (t) => progress.topicMastery[t.id] === 'green'
                    ).length;

                    return (
                      <section key={mod.id} className="module-roadmap-section">
                        <div className="roadmap-header">
                          <div>
                            <span className={`badge ${mod.badgeClass}`}>{mod.shortName}</span>
                            <h3>{mod.name}</h3>
                          </div>
                          <span className="muted-label">
                            {completedCount} / {modTopics.length} Kapitel 1,0-ready · Klausur{' '}
                            {mod.examLabel}
                          </span>
                        </div>

                        <div className="roadmap-list">
                          {modTopics.map((t, idx) => {
                            const lvl = progress.topicMastery[t.id] || 'red';
                            const isDone = lvl === 'green';
                            const isCurrent =
                              !isDone &&
                              (firstIncompleteIdx === idx || firstIncompleteIdx === -1);
                            const isLocked =
                              !isDone && firstIncompleteIdx !== -1 && idx > firstIncompleteIdx;

                            return (
                              <div
                                key={t.id}
                                className={`roadmap-node ${
                                  isDone ? 'done' : isCurrent ? 'current' : 'locked'
                                }`}
                                onClick={() => setActiveTopic(t)}
                              >
                                <div className="roadmap-status-col">
                                  <div className="roadmap-icon-circle">
                                    {isDone ? (
                                      <CheckCircle2 size={18} />
                                    ) : isCurrent ? (
                                      <CircleDot size={18} />
                                    ) : (
                                      <Lock size={15} />
                                    )}
                                  </div>
                                  {idx < modTopics.length - 1 && (
                                    <div className="roadmap-connector" />
                                  )}
                                </div>

                                <div className="card roadmap-card">
                                  <div className="r-top">
                                    <span className="chapter-tag">
                                      Kapitel {t.chapter} · ca. {t.estimatedMinutes} Min.
                                    </span>
                                    <span className={`mastery-dot ${lvl}`}>
                                      {isDone
                                        ? 'Abgeschlossen (1,0)'
                                        : isCurrent
                                        ? 'Aktuell dran'
                                        : `Empfohlen nach Kap. ${t.chapter - 1}`}
                                    </span>
                                  </div>
                                  <h4>{t.title}</h4>
                                  <p className="muted-label">{t.learningGoal}</p>
                                  {t.prerequisite && (
                                    <div
                                      style={{
                                        fontSize: '0.76rem',
                                        color: 'var(--muted)',
                                        marginBottom: '6px',
                                      }}
                                    >
                                      {t.prerequisite}
                                    </div>
                                  )}
                                  <div className="card-meta">
                                    {t.exercises.length} Übungsaufgaben · {t.flashcards.length}{' '}
                                    Flashcards
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </section>
                    );
                  }
                )}
              </div>
            )}

            {/* TAB 3: PRÜFUNGS-ARENA */}
            {tab === 'arena' && <ExamArena />}

            {/* TAB 4: ZEITPLAN & RASTER */}
            {tab === 'schedule' && (
              <ScheduleView
                todayDateKey={todayPlanDay.date}
                completedDays={progress.completedDays || {}}
                lockedDays={progress.lockedDays || {}}
                scheduleItems={scheduleItems}
                onOpenDay={handleOpenDay}
                onToggleDay={handleToggleDay}
                onLockDay={handleLockDay}
                onUnlockDay={handleUnlockDay}
                onMoveItem={handleMoveItem}
                onRebalance={handleRebalance}
                onResetSchedule={handleResetSchedule}
                onStartTopic={(topic) => setActiveTopic(topic)}
                moduleReadiness={moduleReadiness}
              />
            )}
          </>
        )}
      </main>

      {/* Gemini KI-Tutor Seitenleiste / Bottom-Sheet */}
      <GeminiTutorSidebar
        open={tutorOpen}
        onClose={() => setTutorOpen(false)}
        apiKey={apiKey}
        onOpenSettings={() => setSettingsOpen(true)}
        context={tutorContext}
        pendingPrompt={pendingPrompt}
        onConsumePendingPrompt={() => setPendingPrompt(null)}
      />

      {/* Einstellungen Modal (Gemini API-Key) */}
      <SettingsModal
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        onApiKeyChange={setApiKey}
      />

      {undoState && (
        <div
          className="undo-toast"
          style={{
            flexDirection: 'column',
            alignItems: 'stretch',
            gap: '8px',
            maxWidth: '520px',
            width: 'calc(100% - 32px)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
            <span style={{ fontWeight: 600 }}>{undoState.label}</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
              <button
                className="undo-btn"
                onClick={() => {
                  setProgress((prev) => ({
                    ...prev,
                    scheduleItems: undoState.scheduleItems,
                    lockedDays: undoState.lockedDays,
                  }));
                  setUndoState(null);
                }}
              >
                Rückgängig
              </button>
              <button
                type="button"
                aria-label="Meldung schließen"
                onClick={() => setUndoState(null)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'inherit',
                  opacity: 0.7,
                  cursor: 'pointer',
                  fontSize: '1rem',
                  lineHeight: 1,
                  padding: '2px 4px',
                }}
              >
                ×
              </button>
            </div>
          </div>

          {undoState.details && undoState.details.length > 0 && (
            <ul
              style={{
                margin: 0,
                paddingLeft: '0',
                listStyle: 'none',
                display: 'flex',
                flexDirection: 'column',
                gap: '4px',
                fontSize: '0.8rem',
              }}
            >
              {undoState.details.map((d, idx) => (
                <li
                  key={idx}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '10px',
                    padding: '4px 8px',
                    borderRadius: '6px',
                    background: 'rgba(255, 255, 255, 0.06)',
                  }}
                >
                  <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    <strong>[{d.subject}]</strong> {d.title}
                  </span>
                  <span style={{ whiteSpace: 'nowrap', fontWeight: 600, color: 'var(--accent)' }}>
                    → {d.toDate}
                  </span>
                </li>
              ))}
            </ul>
          )}

          {undoState.unplaceableCount && undoState.unplaceableCount > 0 ? (
            <div style={{ fontSize: '0.78rem', color: 'var(--yellow)' }}>
              Hinweis: {undoState.unplaceableCount} Paket(e) konnten vor der Klausurfrist nicht mehr verschoben werden.
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
};
