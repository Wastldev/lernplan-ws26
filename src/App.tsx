import React, { useEffect, useMemo, useState } from 'react';
import {
  Flame,
  Play,
  BookOpen,
  Swords,
  CalendarDays,
  Sun,
  Moon,
  Sparkles,
  CheckCircle2,
  Lock,
  Settings,
  Clock,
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
import { matchTopicForTitle, ScheduleView } from './components/ScheduleView';
import { GeminiTutorSidebar } from './components/GeminiTutorSidebar';
import { SettingsModal } from './components/SettingsModal';

type NavTab = 'today' | 'modules' | 'arena' | 'schedule';

function daysUntil(targetISO: string): number {
  const today = new Date(getTodayISO() + 'T00:00:00');
  const target = new Date(targetISO + 'T00:00:00');
  return Math.max(0, Math.ceil((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)));
}

export const App: React.FC = () => {
  const [tab, setTab] = useState<NavTab>('today');
  const [dark, setDark] = useState(true);
  const [progress, setProgress] = useState<UserProgress>(() => updateStreak(loadProgress()));
  const [activeTopic, setActiveTopic] = useState<TopicLesson | null>(null);
  const [moduleFilter, setModuleFilter] = useState<ModuleId | 'all'>('all');
  const [undoState, setUndoState] = useState<{
    label: string;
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
    prevLocked: Record<string, boolean>
  ) => {
    setUndoState({ label, scheduleItems: prevSchedule, lockedDays: prevLocked });
    setTimeout(() => {
      setUndoState((cur) => (cur?.label === label ? null : cur));
    }, 5000);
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
    setProgress((prev) => ({
      ...prev,
      completedDays: {
        ...prev.completedDays,
        [dateKey]: !prev.completedDays[dateKey],
      },
    }));
  };

  const handleLockDay = (dateKey: string) => {
    const prevSched = scheduleItems;
    const prevLocked = progress.lockedDays || {};
    const { nextSchedule, nextLocked } = lockAndRedistribute(
      daysList,
      prevSched,
      prevLocked,
      dateKey
    );
    showUndo(`Tag ${dateKey} gesperrt & umverteilt`, prevSched, prevLocked);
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

  const isTodayLocked = !!(progress.lockedDays || {})[todayPlanDay.date];
  const todayPlanItems = scheduleItems[todayPlanDay.date] || [];
  const nextOpenDay = useMemo(() => {
    return daysList.find(
      (d) =>
        d.date !== todayPlanDay.date &&
        !(progress.lockedDays || {})[d.date] &&
        (scheduleItems[d.date] || []).length > 0
    );
  }, [daysList, todayPlanDay.date, progress.lockedDays, scheduleItems]);

  // Eindeutiges Hauptthema für "Heute lernen" (aus heutigem Plan oder chronologisch nächstes offenes Kapitel)
  const primaryTodayTopic = useMemo(() => {
    if (!isTodayLocked && todayPlanItems.length > 0) {
      return matchTopicForTitle(todayPlanItems[0].title, todayPlanItems[0].subject);
    }
    return (
      CURRICULUM.find((t) => (progress.topicMastery[t.id] || 'red') !== 'green') ||
      CURRICULUM[0]
    );
  }, [isTodayLocked, todayPlanItems, progress.topicMastery]);

  const primaryTodayMod = MODULES.find((m) => m.id === primaryTodayTopic.module);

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
            setTab('today');
          }}
        >
          <Sparkles size={18} className="text-accent" />
          <span>THI 1,0 Lern-App</span>
        </div>

        <nav className="main-nav">
          <button
            className={`nav-btn ${tab === 'today' && !activeTopic ? 'active' : ''}`}
            onClick={() => {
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
          <button
            className={`nav-btn ${tab === 'schedule' && !activeTopic ? 'active' : ''}`}
            onClick={() => {
              setActiveTopic(null);
              setTab('schedule');
            }}
          >
            <CalendarDays size={15} /> Zeitplan &amp; Raster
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
          />
        ) : (
          <>
            {/* TAB 1: HEUTE LERNEN (Klarer Roter Faden) */}
            {tab === 'today' && (
              <div className="dashboard">
                <section className="hero-card">
                  <div className="hero-left">
                    <div className="hero-badges-row">
                      <div className="streak-pill">
                        <Flame size={15} /> {progress.streak} Tage Lern-Streak
                      </div>
                      <span className="duration-pill">
                        <Clock size={13} /> ca. {primaryTodayTopic.estimatedMinutes} Min.
                      </span>
                    </div>

                    <h1 className="today-focus-heading">
                      Heute ({todayPlanDay.date}): {primaryTodayMod?.shortName} – Kapitel{' '}
                      {primaryTodayTopic.chapter}: {primaryTodayTopic.title}
                    </h1>

                    <p className="today-learning-goal">
                      {primaryTodayTopic.learningGoal}
                    </p>

                    <p className="muted-label" style={{ marginTop: 4 }}>
                      Fällige Spaced-Repetition-Karten: <strong>{dueFlashcards.length}</strong> ·
                      Linearer 4-Schritte-Pfad (Grundlagen → Beispiel → Übungen → Selbsttest)
                    </p>

                    <div className="hero-cta-row">
                      <button
                        className="btn-hero"
                        onClick={() => setActiveTopic(primaryTodayTopic)}
                      >
                        <Play size={18} /> Kapitel {primaryTodayTopic.chapter} jetzt starten
                      </button>
                      <button
                        className="btn-secondary"
                        onClick={() => {
                          setModuleFilter(primaryTodayTopic.module);
                          setTab('modules');
                        }}
                      >
                        <BookOpen size={15} /> Modul-Landkarte öffnen
                      </button>
                    </div>
                  </div>

                  <div className="countdown-grid">
                    <div className="cd-box">
                      <span className="cd-days">{daysUntil('2027-01-16')}d</span>
                      <span className="cd-label">GP1 (16.01.)</span>
                    </div>
                    <div className="cd-box">
                      <span className="cd-days">{daysUntil('2027-01-18')}d</span>
                      <span className="cd-label">MG1 (18.01.)</span>
                    </div>
                    <div className="cd-box">
                      <span className="cd-days">{daysUntil('2027-01-28')}d</span>
                      <span className="cd-label">INF1 (28.01.)</span>
                    </div>
                  </div>
                </section>

                {/* Prüfungsreife je Modul */}
                <section className="readiness-grid">
                  {MODULES.map((m) => (
                    <div
                      key={m.id}
                      className="card readiness-card"
                      onClick={() => {
                        setModuleFilter(m.id);
                        setTab('modules');
                      }}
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
                      <span className="r-sub">Klausur: {m.examLabel}</span>
                    </div>
                  ))}
                </section>

                {/* Heutige Lernpakete (synchronisiert mit Umplanung) */}
                <section className="card">
                  {isTodayLocked ? (
                    <div className="free-day-box">
                      <h3>Heute ({todayPlanDay.date}) ist ein freier Tag</h3>
                      <p className="muted-label">
                        Alle heutigen Aufgaben wurden vor den Klausuren umverteilt. Genieße die Pause –
                        oder ziehe freiwillig ein Paket von morgen vor:
                      </p>
                      {nextOpenDay && (
                        <button
                          className="btn-apple-subtle"
                          onClick={() => {
                            const first = (scheduleItems[nextOpenDay.date] || [])[0];
                            if (first) setActiveTopic(matchTopicForTitle(first.title, first.subject));
                          }}
                        >
                          Freiwillig vorziehen ({nextOpenDay.date}) →
                        </button>
                      )}
                    </div>
                  ) : (
                    <>
                      <h3>Heutige Lernpakete ({todayPlanDay.date})</h3>
                      <div className="topic-list">
                        {todayPlanItems.length === 0 ? (
                          <p className="muted-label">Für heute stehen keine Pakete an.</p>
                        ) : (
                          todayPlanItems.map((item) => {
                            const matched = matchTopicForTitle(item.title, item.subject);
                            return (
                              <div
                                key={item.id}
                                className="topic-row"
                                onClick={() => setActiveTopic(matched)}
                              >
                                <div>
                                  <strong>{item.title}</strong>
                                  <div className="muted-label">
                                    {item.subject} · Kapitel {matched.chapter} · ca. {item.minutes} Min.
                                  </div>
                                </div>
                                <span className="btn-apple-subtle">Lernen →</span>
                              </div>
                            );
                          })
                        )}
                      </div>
                    </>
                  )}
                </section>
              </div>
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
                completedDays={progress.completedDays || {}}
                lockedDays={progress.lockedDays || {}}
                scheduleItems={scheduleItems}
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
        <div className="undo-toast">
          <span>{undoState.label}</span>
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
        </div>
      )}
    </div>
  );
};
