import React, { useEffect, useMemo, useState } from 'react';
import { Swords, Clock, CheckCircle2, XCircle, Shuffle } from 'lucide-react';
import { CURRICULUM, MODULES } from '../data/curriculum';
import { CodeBlock } from './CodeBlock';
import { Exercise, ModuleId } from '../types/learning';

interface ArenaItem {
  topicTitle: string;
  module: ModuleId;
  exercise: Exercise;
}

export const ExamArena: React.FC = () => {
  const [mode, setMode] = useState<'interleaving' | 'exam'>('interleaving');
  const [selectedModule, setSelectedModule] = useState<ModuleId | 'all'>('all');
  const [started, setStarted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(20 * 60);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [userInputs, setUserInputs] = useState<Record<string, string>>({});
  const [results, setResults] = useState<Record<string, 'correct' | 'wrong'>>({});
  const [finished, setFinished] = useState(false);

  const pool: ArenaItem[] = useMemo(() => {
    const all: ArenaItem[] = [];
    CURRICULUM.forEach((t) => {
      if (selectedModule === 'all' || t.module === selectedModule) {
        t.exercises.forEach((ex) => {
          all.push({ topicTitle: t.title, module: t.module, exercise: ex });
        });
      }
    });
    return all.sort(() => Math.random() - 0.5);
  }, [selectedModule, started]);

  useEffect(() => {
    if (!started || finished || mode !== 'exam') return;
    const id = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          setFinished(true);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [started, finished, mode]);

  const startArena = (m: 'interleaving' | 'exam') => {
    setMode(m);
    setStarted(true);
    setFinished(false);
    setCurrentIdx(0);
    setResults({});
    setUserInputs({});
    setSecondsLeft(20 * 60);
  };

  if (!started) {
    return (
      <div className="arena-setup">
        <div className="card">
          <h2>
            <Swords size={20} /> Prüfungs-Arena (Stufe 4)
          </h2>
          <p className="muted-label">
            Trainiere das Erkennen des richtigen Lösungsansatzes ohne Vorwarnung (Interleaving)
            oder simuliere eine echte Klausur unter Zeitdruck.
          </p>

          <div className="arena-filter">
            <label>Fachauswahl:</label>
            <select
              value={selectedModule}
              onChange={(e) => setSelectedModule(e.target.value as ModuleId | 'all')}
            >
              <option value="all">Alle Fächer gemischt (Interleaving-Mix)</option>
              {MODULES.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.shortName} (Klausur: {m.examLabel})
                </option>
              ))}
            </select>
          </div>

          <div className="grid-2" style={{ marginTop: 16 }}>
            <div className="card">
              <h3>
                <Shuffle size={16} /> Interleaving-Mix
              </h3>
              <p className="muted-label">
                Mischt Aufgaben aus Algebra, Analysis, GP1 und INF1 bunt durcheinander –
                ohne Timer.
              </p>
              <button className="btn-primary" onClick={() => startArena('interleaving')}>
                Interleaving starten
              </button>
            </div>

            <div className="card">
              <h3>
                <Clock size={16} /> Klausur-Simulator (20 Min.)
              </h3>
              <p className="muted-label">
                Countdown-Timer + automatische Schwachstellen-Auswertung am Ende.
              </p>
              <button className="btn-primary" onClick={() => startArena('exam')}>
                Probeklausur starten
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (finished) {
    const total = pool.length;
    const correctCount = Object.values(results).filter((r) => r === 'correct').length;
    const weakTopics = Array.from(
      new Set(
        pool
          .filter((item) => results[item.exercise.id] === 'wrong')
          .map((item) => item.topicTitle)
      )
    );

    return (
      <div className="card">
        <h2>Auswertung der Prüfungs-Arena</h2>
        <p className="score-big">
          {correctCount} / {total} Aufgaben sicher gelöst (
          {total > 0 ? Math.round((correctCount / total) * 100) : 0}%)
        </p>

        {weakTopics.length > 0 ? (
          <div className="pitfall-card card">
            <h4>Deine größten Lücken vor den Klausuren (16.01. / 18.01. / 28.01.):</h4>
            <ul>
              {weakTopics.map((wt) => (
                <li key={wt}>{wt}</li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="checklist-card card">
            <strong>Stark! Keine Schwachstellen in diesem Durchlauf.</strong>
          </div>
        )}

        <button className="btn-primary" onClick={() => setStarted(false)}>
          Neue Runde starten
        </button>
      </div>
    );
  }

  const current = pool[currentIdx];
  if (!current) {
    return (
      <div className="card">
        <p>Keine Aufgaben für diese Auswahl gefunden.</p>
        <button className="btn-secondary" onClick={() => setStarted(false)}>
          Zurück
        </button>
      </div>
    );
  }

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');
  const modMeta = MODULES.find((m) => m.id === current.module);

  return (
    <div className="card">
      <div className="session-header">
        <span className={`badge ${modMeta?.badgeClass || ''}`}>
          {modMeta?.shortName} · Aufgabe {currentIdx + 1} / {pool.length}
        </span>
        {mode === 'exam' && (
          <span className="pomo-time">
            <Clock size={14} /> {mins}:{secs}
          </span>
        )}
      </div>

      <h3>{current.topicTitle}</h3>
      <p>{current.exercise.prompt}</p>
      {current.exercise.codeSnippet && <CodeBlock code={current.exercise.codeSnippet} />}

      <textarea
        className="scratch-area"
        rows={3}
        placeholder="Deine Lösung / dein Rechenweg..."
        value={userInputs[current.exercise.id] || ''}
        onChange={(e) =>
          setUserInputs((p) => ({ ...p, [current.exercise.id]: e.target.value }))
        }
      />

      <div className="solution-box" style={{ marginTop: 10 }}>
        <strong>Musterlösung zum Selbstabgleich:</strong> {current.exercise.answer}
      </div>

      <div className="ex-actions" style={{ marginTop: 14 }}>
        <button
          className="sm2-btn q5"
          onClick={() => {
            setResults((p) => ({ ...p, [current.exercise.id]: 'correct' }));
            if (currentIdx + 1 < pool.length) setCurrentIdx((i) => i + 1);
            else setFinished(true);
          }}
        >
          <CheckCircle2 size={14} /> Richtig gelöst → Weiter
        </button>
        <button
          className="sm2-btn q0"
          onClick={() => {
            setResults((p) => ({ ...p, [current.exercise.id]: 'wrong' }));
            if (currentIdx + 1 < pool.length) setCurrentIdx((i) => i + 1);
            else setFinished(true);
          }}
        >
          <XCircle size={14} /> Lücke markieren → Weiter
        </button>
      </div>
    </div>
  );
};
