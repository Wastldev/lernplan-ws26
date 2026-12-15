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
} from 'lucide-react';
import { CURRICULUM, MODULES } from './data/curriculum';
import { MasteryLevel, ModuleId, SM2Quality, TopicLesson, UserProgress } from './types/learning';
import {
  calculateSM2,
  getTodayISO,
  loadProgress,
  saveProgress,
  updateStreak,
} from './utils/sm2';
import { LearningSession } from './components/LearningSession';
import { ExamArena } from './components/ExamArena';
import { ScheduleView } from './components/ScheduleView';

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

  const startRecommendedSession = () => {
    // Priorisiere Themen mit Status 'red', sonst erstes Thema
    const nextTopic =
      CURRICULUM.find((t) => (progress.topicMastery[t.id] || 'red') === 'red') ||
      CURRICULUM[0];
    setActiveTopic(nextTopic);
  };

  return (
    <div className="app-shell">
      {/* Top-Leiste mit Navigation & Pomodoro */}
      <header className="topbar">
        <div className="brand" onClick={() => { setActiveTopic(null); setTab('today'); }}>
          <Sparkles size={18} className="text-accent" />
          <span>THI 1,0 Lern-App</span>
        </div>

        <nav className="main-nav">
          <button
            className={`nav-btn ${tab === 'today' && !activeTopic ? 'active' : ''}`}
            onClick={() => { setActiveTopic(null); setTab('today'); }}
          >
            <Flame size={15} /> Heute lernen
          </button>
          <button
            className={`nav-btn ${tab === 'modules' && !activeTopic ? 'active' : ''}`}
            onClick={() => { setActiveTopic(null); setTab('modules'); }}
          >
            <BookOpen size={15} /> Fächer &amp; Module
          </button>
          <button
            className={`nav-btn ${tab === 'arena' && !activeTopic ? 'active' : ''}`}
            onClick={() => { setActiveTopic(null); setTab('arena'); }}
          >
            <Swords size={15} /> Prüfungs-Arena
          </button>
          <button
            className={`nav-btn ${tab === 'schedule' && !activeTopic ? 'active' : ''}`}
            onClick={() => { setActiveTopic(null); setTab('schedule'); }}
          >
            <CalendarDays size={15} /> Zeitplan &amp; Raster
          </button>
        </nav>

        <div className="topbar-right">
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
            onRateFlashcard={handleRateFlashcard}
            onSetMastery={handleSetMastery}
            onSaveBlurting={handleSaveBlurting}
            onBack={() => setActiveTopic(null)}
          />
        ) : (
          <>
            {/* TAB 1: HEUTE LERNEN (Action-First) */}
            {tab === 'today' && (
              <div className="dashboard">
                <section className="hero-card">
                  <div className="hero-left">
                    <div className="streak-pill">
                      <Flame size={15} /> {progress.streak} Tage Lern-Streak
                    </div>
                    <h1>Bereit für deine 1,0?</h1>
                    <p className="muted-label">
                      Fällige Spaced-Repetition-Karten heute: <strong>{dueFlashcards.length}</strong> ·
                      Geführter 4-Stufen-Loop (Verstehen → Rechnen/Code → Recall → Arena)
                    </p>
                    <button className="btn-hero" onClick={startRecommendedSession}>
                      <Play size={18} /> Heutige Lernsession starten
                    </button>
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

                {/* Schnellzugriff auf offene Themen */}
                <section className="card">
                  <h3>Empfohlene Themen für heute</h3>
                  <div className="topic-list">
                    {CURRICULUM.slice(0, 4).map((t) => {
                      const lvl = progress.topicMastery[t.id] || 'red';
                      return (
                        <div
                          key={t.id}
                          className="topic-row"
                          onClick={() => setActiveTopic(t)}
                        >
                          <div>
                            <strong>{t.title}</strong>
                            <div className="muted-label">{t.subtitle}</div>
                          </div>
                          <span className={`mastery-dot ${lvl}`}>
                            {lvl === 'green' ? (
                              <CheckCircle2 size={14} />
                            ) : lvl === 'yellow' ? (
                              'Unsicher'
                            ) : (
                              'Offen'
                            )}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </section>
              </div>
            )}

            {/* TAB 2: FÄCHER & MODULE */}
            {tab === 'modules' && (
              <div>
                <div className="filter-bar">
                  <button
                    className={`filter-pill ${moduleFilter === 'all' ? 'active' : ''}`}
                    onClick={() => setModuleFilter('all')}
                  >
                    Alle ({CURRICULUM.length})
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

                <div className="modules-grid">
                  {CURRICULUM.filter(
                    (t) => moduleFilter === 'all' || t.module === moduleFilter
                  ).map((t) => {
                    const mod = MODULES.find((m) => m.id === t.module);
                    const lvl = progress.topicMastery[t.id] || 'red';
                    return (
                      <div
                        key={t.id}
                        className="card module-topic-card"
                        onClick={() => setActiveTopic(t)}
                      >
                        <div className="r-top">
                          <span className={`badge ${mod?.badgeClass || ''}`}>
                            {mod?.shortName}
                          </span>
                          <span className={`mastery-dot ${lvl}`}>
                            {lvl === 'green'
                              ? '1,0-ready'
                              : lvl === 'yellow'
                              ? 'Unsicher'
                              : 'Lücke'}
                          </span>
                        </div>
                        <h4>{t.title}</h4>
                        <p className="muted-label">{t.subtitle}</p>
                        <div className="card-meta">
                          {t.exercises.length} Aufgaben · {t.flashcards.length} Flashcards
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* TAB 3: PRÜFUNGS-ARENA */}
            {tab === 'arena' && <ExamArena />}

            {/* TAB 4: ZEITPLAN & RASTER */}
            {tab === 'schedule' && (
              <ScheduleView
                completedDays={progress.completedDays}
                onToggleDay={handleToggleDay}
                onStartTopic={(topic) => setActiveTopic(topic)}
                moduleReadiness={moduleReadiness}
              />
            )}
          </>
        )}
      </main>
    </div>
  );
};
