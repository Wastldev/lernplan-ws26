import React, { useEffect, useState } from 'react';
import { Play, Pause, RotateCcw, Timer } from 'lucide-react';

export const PomodoroTimer: React.FC = () => {
  const [preset, setPreset] = useState<'25' | '50'>('25');
  const [isBreak, setIsBreak] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          const nextIsBreak = !isBreak;
          setIsBreak(nextIsBreak);
          const mins = nextIsBreak ? (preset === '25' ? 5 : 10) : Number(preset);
          return mins * 60;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running, isBreak, preset]);

  const switchPreset = (next: '25' | '50') => {
    setRunning(false);
    setIsBreak(false);
    setPreset(next);
    setSecondsLeft(Number(next) * 60);
  };

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  return (
    <div className="pomodoro-bar">
      <Timer size={16} className="text-accent" />
      <span className="pomo-phase">{isBreak ? 'Pause' : 'Fokus'}</span>
      <span className="pomo-time">
        {mins}:{secs}
      </span>
      <button
        className="icon-btn"
        onClick={() => setRunning((r) => !r)}
        title={running ? 'Pausieren' : 'Starten'}
      >
        {running ? <Pause size={14} /> : <Play size={14} />}
      </button>
      <button
        className="icon-btn"
        onClick={() => {
          setRunning(false);
          setIsBreak(false);
          setSecondsLeft(Number(preset) * 60);
        }}
        title="Zurücksetzen"
      >
        <RotateCcw size={14} />
      </button>
      <div className="pomo-presets">
        <button
          className={`preset-btn ${preset === '25' ? 'active' : ''}`}
          onClick={() => switchPreset('25')}
        >
          25/5
        </button>
        <button
          className={`preset-btn ${preset === '50' ? 'active' : ''}`}
          onClick={() => switchPreset('50')}
        >
          50/10
        </button>
      </div>
    </div>
  );
};
