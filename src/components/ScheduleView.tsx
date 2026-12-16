import React, { useMemo, useState } from 'react';
import {
  Calendar,
  List,
  CheckCircle2,
  Circle,
  ArrowRight,
  Lock,
  Unlock,
  MoreHorizontal,
  AlertTriangle,
  Scale,
  RotateCcw,
  GripVertical,
} from 'lucide-react';
import rawDays from '../../data/days.json';
import { CURRICULUM } from '../data/curriculum';
import { ModuleId, PlanItem, ScheduleDay, TopicLesson } from '../types/learning';
import {
  canMoveItemToDate,
  findOverloadedDays,
  getDayMinutes,
} from '../utils/scheduler';

interface ScheduleViewProps {
  todayDateKey: string;
  completedDays: Record<string, boolean>;
  lockedDays: Record<string, boolean>;
  scheduleItems: Record<string, PlanItem[]>;
  onOpenDay: (dateKey: string) => void;
  onToggleDay: (dateKey: string) => void;
  onLockDay: (dateKey: string) => void;
  onUnlockDay: (dateKey: string) => void;
  onMoveItem: (itemId: string, fromDate: string, toDate: string) => void;
  onRebalance: () => void;
  onResetSchedule: () => void;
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

export function resolveTopicForPlanItem(item: PlanItem): TopicLesson {
  if (item.topicId) {
    const exact = CURRICULUM.find((x) => x.id === item.topicId);
    if (exact) return exact;
  }
  return matchTopicForTitle(item.title, item.subject);
}

export function matchTopicForTitle(titleText: string, subjFallback = ''): TopicLesson {
  const t = (titleText + ' ' + subjFallback).toLowerCase();
  if (t.includes('switch') || t.includes('enum') || t.includes('bool')) {
    return CURRICULUM.find((x) => x.id === 'gp1-switch-enum-typedef') || CURRICULUM[0];
  }
  if (t.includes('getrennte') || t.includes('header') || t.includes('linker')) {
    return CURRICULUM.find((x) => x.id === 'gp1-separate-compilation') || CURRICULUM[0];
  }
  if (t.includes('malloc') || t.includes('liste') || t.includes('heap')) {
    return CURRICULUM.find((x) => x.id === 'gp1-pointers-malloc-lists') || CURRICULUM[0];
  }
  if (t.includes('pointer') || t.includes('zeiger') || t.includes('speicherobjekt')) {
    return CURRICULUM.find((x) => x.id === 'gp1-pointers-memory') || CURRICULUM[0];
  }
  if (t.includes('array') || t.includes('struct') || t.includes('string')) {
    return CURRICULUM.find((x) => x.id === 'gp1-arrays-strings-structs') || CURRICULUM[0];
  }
  if (t.includes('rekursion') || t.includes('funktion') || t.includes('stack')) {
    return CURRICULUM.find((x) => x.id === 'gp1-functions-recursion') || CURRICULUM[0];
  }
  if (t.includes('gp1') || t.includes('c-grundlagen') || t.includes('compiler')) {
    return CURRICULUM.find((x) => x.module === 'gp1') || CURRICULUM[0];
  }
  if (t.includes('festkomma')) {
    return CURRICULUM.find((x) => x.id === 'inf1-fixedpoint') || CURRICULUM[0];
  }
  if (t.includes('transistor') || t.includes('cmos') || t.includes('mosfet')) {
    return CURRICULUM.find((x) => x.id === 'inf1-transistors-cmos') || CURRICULUM[0];
  }
  if (t.includes('flip-flop') || t.includes('schaltwerk') || t.includes('mealy') || t.includes('moore')) {
    return CURRICULUM.find((x) => x.id === 'inf1-sequential-flipflops') || CURRICULUM[0];
  }
  if (t.includes('assembler') || t.includes('maschine') || t.includes('rechnerarchitektur')) {
    return CURRICULUM.find((x) => x.id === 'inf1-arch-assembler') || CURRICULUM[0];
  }
  if (t.includes('peripherie') || t.includes('cache') || t.includes('speicherhierarchie')) {
    return CURRICULUM.find((x) => x.id === 'inf1-memory-periphery') || CURRICULUM[0];
  }
  if (t.includes('digital') || t.includes('kv') || t.includes('boolesche')) {
    return CURRICULUM.find((x) => x.id === 'inf1-digital-kv') || CURRICULUM[0];
  }
  if (t.includes('automat') || t.includes('grammatik') || t.includes('formale')) {
    return CURRICULUM.find((x) => x.id === 'inf1-arch-automata') || CURRICULUM[0];
  }
  if (t.includes('ieee') || t.includes('zweierkomplement') || t.includes('negative')) {
    return CURRICULUM.find((x) => x.id === 'inf1-numbers-ieee754') || CURRICULUM[0];
  }
  if (t.includes('inf1') || t.includes('zahlensystem') || t.includes('algorithmus')) {
    return CURRICULUM.find((x) => x.id === 'inf1-algo-info') || CURRICULUM[0];
  }
  if (t.includes('determinante') || t.includes('sarrus') || t.includes('laplace')) {
    return CURRICULUM.find((x) => x.id === 'mg1-alg-determinants') || CURRICULUM[0];
  }
  if (t.includes('matrizen') || t.includes('matrix') || t.includes('rang') || t.includes('inverse')) {
    return CURRICULUM.find((x) => x.id === 'mg1-alg-matrices-rank-inv') || CURRICULUM[0];
  }
  if (t.includes('lgs') || t.includes('gauß') || t.includes('gleichungssystem')) {
    return CURRICULUM.find((x) => x.id === 'mg1-alg-lgs-gauss') || CURRICULUM[0];
  }
  if (t.includes('induktion') || t.includes('beweis') || t.includes('sigma')) {
    return CURRICULUM.find((x) => x.id === 'mg1-alg-induction-lgs') || CURRICULUM[0];
  }
  if (t.includes('abbildung') || t.includes('injektiv') || t.includes('menge')) {
    return CURRICULUM.find((x) => x.id === 'mg1-alg-maps') || CURRICULUM[0];
  }
  if (t.includes('dgl') || t.includes('differentialgleichung')) {
    return CURRICULUM.find((x) => x.id === 'mg1-ana-ode') || CURRICULUM[0];
  }
  if (t.includes('stetigkeit') || t.includes('zwischenwert')) {
    return CURRICULUM.find((x) => x.id === 'mg1-ana-continuity-limits') || CURRICULUM[0];
  }
  if (t.includes('folgen') || t.includes('reihen') || t.includes('grenzwert')) {
    return CURRICULUM.find((x) => x.id === 'mg1-ana-sequences-series') || CURRICULUM[0];
  }
  if (t.includes('differential') || t.includes('ableitung') || t.includes('hôpital')) {
    return CURRICULUM.find((x) => x.id === 'mg1-ana-diff') || CURRICULUM[0];
  }
  if (t.includes('reelle funktion') || t.includes('umkehrfunktion')) {
    return CURRICULUM.find((x) => x.id === 'mg1-ana-real-functions') || CURRICULUM[0];
  }
  if (t.includes('algebra') || t.includes('aussagenlogik') || t.includes('logik')) {
    return CURRICULUM.find((x) => x.id === 'mg1-alg-logic-sets') || CURRICULUM[0];
  }
  return CURRICULUM.find((x) => x.module === 'mg1_mue') || CURRICULUM[0];
}

export const ScheduleView: React.FC<ScheduleViewProps> = ({
  todayDateKey,
  completedDays,
  lockedDays,
  scheduleItems,
  onOpenDay,
  onToggleDay,
  onLockDay,
  onUnlockDay,
  onMoveItem,
  onRebalance,
  onResetSchedule,
  onStartTopic,
  moduleReadiness,
}) => {
  const days = rawDays as unknown as ScheduleDay[];
  const [subjectFilter, setSubjectFilter] = useState<SubjectFilter>('all');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('weeks');
  const [dragged, setDragged] = useState<{ itemId: string; fromDate: string } | null>(null);
  const [dragOverDate, setDragOverDate] = useState<string | null>(null);
  const [movePopover, setMovePopover] = useState<{ item: PlanItem; fromDate: string } | null>(null);

  const mg1Avg = Math.round(
    (moduleReadiness.mg1_algebra + moduleReadiness.mg1_analysis + moduleReadiness.mg1_mue) / 3
  );

  const overloadedDays = useMemo(() => findOverloadedDays(scheduleItems, 330), [scheduleItems]);

  const filteredDays = useMemo(() => {
    return days.filter((d) => {
      const isDone = !!completedDays[d.date];
      if (statusFilter === 'open' && isDone) return false;
      if (statusFilter === 'done' && !isDone) return false;
      const items = scheduleItems[d.date] || [];
      if (subjectFilter !== 'all') {
        const hasSubject =
          items.some((i) => i.subject === subjectFilter) ||
          d.subject.toUpperCase().includes(subjectFilter);
        if (!hasSubject) return false;
      }
      return true;
    });
  }, [days, completedDays, scheduleItems, subjectFilter, statusFilter]);

  const weeks = useMemo(() => {
    const chunks: ScheduleDay[][] = [];
    for (let i = 0; i < filteredDays.length; i += 7) {
      chunks.push(filteredDays.slice(i, i + 7));
    }
    return chunks;
  }, [filteredDays]);

  const formatMins = (mins: number) => {
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    if (h === 0) return `${m} Min.`;
    return m === 0 ? `${h} Std.` : `${h}h ${m}m`;
  };

  const renderDayCard = (d: ScheduleDay) => {
    const isDone = !!completedDays[d.date];
    const isLocked = !!lockedDays[d.date];
    const isToday = d.date === todayDateKey;
    const items = scheduleItems[d.date] || [];
    const totalMins = getDayMinutes(items);
    const isOver = dragOverDate === d.date;

    return (
      <div
        key={d.date}
        className={`day-card ${isToday ? 'is-today' : ''} ${isDone ? 'is-done' : ''} ${
          isLocked ? 'is-locked' : ''
        } ${isOver ? 'is-drag-over' : ''}`}
        onDragOver={(e) => {
          if (!dragged || isLocked) return;
          const fromItems = scheduleItems[dragged.fromDate] || [];
          const item = fromItems.find((i) => i.id === dragged.itemId);
          if (item && canMoveItemToDate(item, d.date, lockedDays)) {
            e.preventDefault();
            setDragOverDate(d.date);
          }
        }}
        onDragLeave={() => {
          if (dragOverDate === d.date) setDragOverDate(null);
        }}
        onDrop={(e) => {
          e.preventDefault();
          setDragOverDate(null);
          if (dragged && !isLocked && dragged.fromDate !== d.date) {
            onMoveItem(dragged.itemId, dragged.fromDate, d.date);
          }
          setDragged(null);
        }}
      >
        <div className="day-card-top">
          <div className="day-date-row">
            {!isLocked && (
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
            )}
            <div
              style={{ cursor: isLocked ? 'default' : 'pointer' }}
              onClick={() => !isLocked && onOpenDay(d.date)}
              title={isLocked ? undefined : 'Lerntag-Übersicht öffnen'}
            >
              <div className="day-date-title">
                {d.date} {isToday && <span className="today-pill">Heute</span>}
              </div>
              <div className="day-duration">
                {isLocked ? 'Gesperrt / Lernfrei' : `${formatMins(totalMins)} · ${items.length} Pakete`}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            {!isLocked && (
              <button
                className={isToday ? 'btn-primary' : 'btn-secondary'}
                style={{
                  padding: '4px 10px',
                  fontSize: '0.78rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                }}
                onClick={() => onOpenDay(d.date)}
              >
                <span>{isToday ? 'Lerntag starten' : 'Öffnen'}</span>
                <ArrowRight size={13} />
              </button>
            )}
            <button
              className={`lock-btn ${isLocked ? 'locked' : ''}`}
              onClick={() => (isLocked ? onUnlockDay(d.date) : onLockDay(d.date))}
              title={isLocked ? 'Tag entsperren' : 'Tag sperren & Pakete umverteilen'}
            >
              {isLocked ? <Unlock size={13} /> : <Lock size={13} />}
              <span>{isLocked ? 'Freigeben' : 'Sperren'}</span>
            </button>
          </div>
        </div>

        {isLocked ? (
          <div className="locked-placeholder">
            Lernfreier Tag – alle Aufgaben wurden vor den Klausuren umverteilt.
          </div>
        ) : (
          <div className="day-pills">
            {items.length === 0 ? (
              <span className="work-pill muted-label">Puffer / Regeneration</span>
            ) : (
              items.map((item) => (
                <div
                  key={item.id}
                  className="work-pill-interactive"
                  draggable
                  onDragStart={() => setDragged({ itemId: item.id, fromDate: d.date })}
                  onDragEnd={() => {
                    setDragged(null);
                    setDragOverDate(null);
                  }}
                >
                  <GripVertical size={12} className="text-muted drag-handle" />
                  <span className={`mini-subj ${item.subject.toLowerCase()}`}>{item.subject}</span>
                  <span
                    className="work-pill-title"
                    onClick={() => onStartTopic(resolveTopicForPlanItem(item))}
                  >
                    {item.title}
                  </span>
                  <button
                    className="move-icon-btn"
                    onClick={() => setMovePopover({ item, fromDate: d.date })}
                    title="Paket auf anderes Datum verschieben"
                  >
                    <MoreHorizontal size={13} />
                  </button>
                </div>
              ))
            )}
          </div>
        )}

        {!isLocked && items.length > 0 && (
          <div className="day-card-actions">
            <button
              className="btn-apple-subtle"
              onClick={() => onStartTopic(matchTopicForTitle(items[0].title, items[0].subject))}
            >
              Tag jetzt lernen <ArrowRight size={14} />
            </button>
          </div>
        )}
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

      {/* Engpass-Warnung */}
      {overloadedDays.length > 0 && (
        <div className="overload-banner">
          <AlertTriangle size={16} />
          <span>
            <strong>Engpass-Hinweis:</strong> {overloadedDays.length} Tag(e) haben aktuell über
            5,5 Std. Lernzeit (z. B. {overloadedDays[0].date} mit {formatMins(overloadedDays[0].minutes)}).
            Nutze „Plan neu ausbalancieren“ oder gib wieder Tage frei.
          </span>
        </div>
      )}

      {/* 2. Filter, Plan-Aktionen & Ansichts-Umschalter */}
      <div className="schedule-controls card">
        <div className="control-group">
          {(['all', 'GP1', 'MG1', 'INF1'] as SubjectFilter[]).map((f) => (
            <button
              key={f}
              className={`filter-pill ${subjectFilter === f ? 'active' : ''}`}
              onClick={() => setSubjectFilter(f)}
            >
              {f === 'all' ? 'Alle' : f}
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

        <div className="control-group">
          <button className="btn-secondary" onClick={onRebalance} title="Offene Pakete gleichmäßig verteilen">
            <Scale size={14} /> Ausbalancieren
          </button>
          <button className="btn-secondary" onClick={onResetSchedule} title="Originalplan wiederherstellen">
            <RotateCcw size={14} /> Standardplan
          </button>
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

      {/* 4. Verschieben-Popover */}
      {movePopover && (
        <div className="modal-backdrop" onClick={() => setMovePopover(null)}>
          <div className="card move-modal" onClick={(e) => e.stopPropagation()}>
            <h3>Lernpaket verschieben</h3>
            <p className="muted-label">
              <strong>{movePopover.item.title}</strong> ({movePopover.item.subject},{' '}
              {movePopover.item.minutes} Min.) von <strong>{movePopover.fromDate}</strong>:
            </p>
            <div className="move-target-list">
              {days.map((target) => {
                const allowed = canMoveItemToDate(movePopover.item, target.date, lockedDays);
                const isSame = target.date === movePopover.fromDate;
                const currentMins = getDayMinutes(scheduleItems[target.date]);
                const afterMins = currentMins + movePopover.item.minutes;
                if (isSame || !allowed) return null;
                return (
                  <button
                    key={target.date}
                    className="move-target-row"
                    onClick={() => {
                      onMoveItem(movePopover.item.id, movePopover.fromDate, target.date);
                      setMovePopover(null);
                    }}
                  >
                    <span>{target.date}</span>
                    <span className="muted-label">
                      {formatMins(currentMins)} → <strong>{formatMins(afterMins)}</strong>
                    </span>
                  </button>
                );
              })}
            </div>
            <div style={{ marginTop: 12, textAlign: 'right' }}>
              <button className="btn-secondary" onClick={() => setMovePopover(null)}>
                Abbrechen
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
