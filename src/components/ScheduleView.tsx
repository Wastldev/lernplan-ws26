import React, { useMemo, useState } from 'react';
import { Calendar, List, CheckCircle2, Circle, ArrowRight } from 'lucide-react';
import rawDays from '../../data/days.json';
import { CURRICULUM } from '../data/curriculum';
import { ModuleId, ScheduleDay, TopicLesson } from '../types/learning';

interface ScheduleViewProps {
  completedDays: Record<string, boolean>;
  onToggleDay: (dateKey: string) => void;
  onStartTopic: (topic: TopicLesson) => void;
  moduleReadiness: Record<ModuleId, number>;
}

type SubjectFilter = 'all' | 'GP1' | 'MG1' | 'INF1';
type StatusFilter = 'all' | 'open' | 'done';
type ViewMode = 'weeks' | 'timeline';

function daysUntil(targetISO: string): number {
  const today = new Date(new Date().toISOString().slice(0, 10) + 'T00:00:00');
  const target = new Date(targetISO + 'T00:00:00');
  return Math.max(0, Math.ceil((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)));
}

function matchTopicForDay(day: ScheduleDay): TopicLesson {
  const subj = day.subject.toLowerCase();
  const titleText = (day.topics?.map((t) => t.title).join(' ') || day.package || '').toLowerCase();

  if (subj.includes('gp1') || titleText.includes('pointer') || titleText.includes('c-')) {
    if (titleText.includes('pointer') || titleText.includes('malloc')) {
      return CURRICULUM.find((t) => t.id === 'gp1-pointers-malloc-lists') || CURRICULUM[0];
    }
    if (titleText.includes('array') || titleText.includes('struct')) {
      return CURRICULUM.find((t) => t.id === 'gp1-arrays-strings-structs') || CURRICULUM[0];
    }
    if (titleText.includes('rekursion') || titleText.includes('funktion')) {
      return CURRICULUM.find((t) => t.id === 'gp1-functions-recursion') || CURRICULUM[0];
    }
    return CURRICULUM.find((t) => t.module === 'gp1') || CURRICULUM[0];
  }

  if (subj.includes('inf1') || titleText.includes('ieee') || titleText.includes('kv') || titleText.includes('automat')) {
    if (titleText.includes('digital') || titleText.includes('kv')) {
      return CURRICULUM.find((t) => t.id === 'inf1-digital-kv') || CURRICULUM[0];
    }
    if (titleText.includes('rechner') || titleText.includes('automat')) {
      return CURRICULUM.find((t) => t.id === 'inf1-arch-automata') || CURRICULUM[0];
    }
    return CURRICULUM.find((t) => t.module === 'inf1') || CURRICULUM[0];
  }

  if (titleText.includes('induktion') || titleText.includes('lgs') || titleText.includes('matrizen')) {
    return CURRICULUM.find((t) => t.id === 'mg1-alg-induction-lgs') || CURRICULUM[0];
  }
  if (titleText.includes('folgen') || titleText.includes('reihen')) {
    return CURRICULUM.find((t) => t.id === 'mg1-ana-sequences-series') || CURRICULUM[0];
  }
  if (titleText.includes('stetigkeit') || titleText.includes('differential')) {
    return CURRICULUM.find((t) => t.id === 'mg1-ana-diff') || CURRICULUM[0];
  }
  if (titleText.includes('algebra') || titleText.includes('aussagenlogik')) {
    return CURRICULUM.find((t) => t.id === 'mg1-alg-logic-sets') || CURRICULUM[0];
  }
  return CURRICULUM.find((t) => t.module === 'mg1_mue') || CURRICULUM[0];
}

export const ScheduleView: React.FC<ScheduleViewProps> = ({
  completedDays,
  onToggleDay,
  onStartTopic,
  moduleReadiness,
}) => {
  const days = rawDays as unknown as ScheduleDay[];
  const [subjectFilter, setSubjectFilter] = useState<SubjectFilter>('all');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('weeks');

  const mg1Avg = Math.round(
    (moduleReadiness.mg1_algebra + moduleReadiness.mg1_analysis + moduleReadiness.mg1_mue) / 3
  );

  const filteredDays = useMemo(() => {
    return days.filter((d) => {
      const isDone = !!completedDays[d.date];
      if (statusFilter === 'open' && isDone) return false;
      if (statusFilter === 'done' && !isDone) return false;
      if (subjectFilter !== 'all' && !d.subject.toUpperCase().includes(subjectFilter)) {
        return false;
      }
      return true;
    });
  }, [days, completedDays, subjectFilter, statusFilter]);

  // Gruppiere in 7er-Wochenblöcke für das Wochen-Raster
  const weeks = useMemo(() => {
    const chunks: ScheduleDay[][] = [];
    for (let i = 0; i < filteredDays.length; i += 7) {
      chunks.push(filteredDays.slice(i, i + 7));
    }
    return chunks;
  }, [filteredDays]);

  const renderDayCard = (d: ScheduleDay) => {
    const isDone = !!completedDays[d.date];
    const isToday = d.date.startsWith('15.12.2026');
    const topicItems =
      d.topics && d.topics.length > 0
        ? d.topics.slice(0, 3).map((t) => t.title)
        : [d.package || d.task || 'Regeneration / Puffer'];

    return (
      <div
        key={d.date}
        className={`day-card ${isToday ? 'is-today' : ''} ${isDone ? 'is-done' : ''}`}
      >
        <div className="day-card-top">
          <div className="day-date-row">
            <button
              className="check-circle-btn"
              onClick={() => onToggleDay(d.date)}
              title={isDone ? 'Als offen markieren' : 'Tag abhaken'}
            >
              {isDone ? (
                <CheckCircle2 size={18} className="text-green" />
              ) : (
                <Circle size={18} className="text-muted" />
              )}
            </button>
            <div>
              <div className="day-date-title">
                {d.date} {isToday && <span className="today-pill">Heute</span>}
              </div>
              <div className="day-duration">{d.duration}</div>
            </div>
          </div>
          <span className="badge">{d.subject}</span>
        </div>

        <div className="day-pills">
          {topicItems.map((item, idx) => (
            <span key={idx} className="work-pill">
              {item}
            </span>
          ))}
        </div>

        <div className="day-card-actions">
          <button
            className="btn-apple-subtle"
            onClick={() => onStartTopic(matchTopicForDay(d))}
          >
            Tag jetzt lernen <ArrowRight size={14} />
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="schedule-container">
      {/* 1. Prüfungs-Meilenstein-Leiste */}
      <section className="milestone-grid">
        <div className="card milestone-card">
          <div className="ms-top">
            <span className="badge badge-gp1">GP1</span>
            <span className="ms-days">{daysUntil('2027-01-16')} Tage</span>
          </div>
          <div className="ms-title">16.01.2027 · C-Programmierung</div>
          <div className="r-bar">
            <div className="r-fill" style={{ width: `${moduleReadiness.gp1}%`, background: '#0071E3' }} />
          </div>
          <div className="ms-sub">{moduleReadiness.gp1}% Reife · Fokus: Pointer &amp; Listen</div>
        </div>

        <div className="card milestone-card">
          <div className="ms-top">
            <span className="badge badge-mg1">MG1</span>
            <span className="ms-days">{daysUntil('2027-01-18')} Tage</span>
          </div>
          <div className="ms-title">18.01.2027 · Algebra, Analysis &amp; MÜ</div>
          <div className="r-bar">
            <div className="r-fill" style={{ width: `${mg1Avg}%`, background: '#8b5cf6' }} />
          </div>
          <div className="ms-sub">{mg1Avg}% Reife · Fokus: Induktion &amp; Reihen</div>
        </div>

        <div className="card milestone-card">
          <div className="ms-top">
            <span className="badge badge-inf1">INF1</span>
            <span className="ms-days">{daysUntil('2027-01-28')} Tage</span>
          </div>
          <div className="ms-title">28.01.2027 · Digitaltechnik &amp; Automaten</div>
          <div className="r-bar">
            <div className="r-fill" style={{ width: `${moduleReadiness.inf1}%`, background: '#10b981' }} />
          </div>
          <div className="ms-sub">{moduleReadiness.inf1}% Reife · Fokus: KV &amp; DEA/NEA</div>
        </div>
      </section>

      {/* 2. Filter & Ansichts-Umschalter */}
      <div className="schedule-controls card">
        <div className="control-group">
          {(['all', 'GP1', 'MG1', 'INF1'] as SubjectFilter[]).map((f) => (
            <button
              key={f}
              className={`filter-pill ${subjectFilter === f ? 'active' : ''}`}
              onClick={() => setSubjectFilter(f)}
            >
              {f === 'all' ? 'Alle Fächer' : f}
            </button>
          ))}
        </div>

        <div className="control-group">
          {(['all', 'open', 'done'] as StatusFilter[]).map((s) => (
            <button
              key={s}
              className={`filter-pill ${statusFilter === s ? 'active' : ''}`}
              onClick={() => setStatusFilter(s)}
            >
              {s === 'all' ? 'Alle' : s === 'open' ? 'Offen' : 'Erledigt'}
            </button>
          ))}
        </div>

        <div className="segmented-control">
          <button
            className={`seg-btn ${viewMode === 'weeks' ? 'active' : ''}`}
            onClick={() => setViewMode('weeks')}
          >
            <Calendar size={14} /> Wochen-Raster
          </button>
          <button
            className={`seg-btn ${viewMode === 'timeline' ? 'active' : ''}`}
            onClick={() => setViewMode('timeline')}
          >
            <List size={14} /> Timeline
          </button>
        </div>
      </div>

      {/* 3. Tages-Karten */}
      {viewMode === 'weeks' ? (
        <div className="weeks-stack">
          {weeks.map((weekDays, wIdx) => (
            <div key={wIdx} className="week-block">
              <h3 className="week-heading">Woche {wIdx + 1}</h3>
              <div className="days-grid">{weekDays.map(renderDayCard)}</div>
            </div>
          ))}
        </div>
      ) : (
        <div className="timeline-stack">{filteredDays.map(renderDayCard)}</div>
      )}
    </div>
  );
};
