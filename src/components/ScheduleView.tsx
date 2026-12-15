import React from 'react';
import rawDays from '../../data/days.json';
import { ScheduleDay } from '../types/learning';

export const ScheduleView: React.FC = () => {
  const days = rawDays as unknown as (ScheduleDay & { package?: string })[];

  return (
    <div className="card">
      <h2>Zeitplan &amp; Raster (Neben-Übersicht)</h2>
      <p className="muted-label">
        Kompakte Übersicht deines ursprünglichen Lernplans (15.12.2026 – 28.01.2027) zur
        zeitlichen Orientierung.
      </p>
      <div className="table-wrap">
        <table className="schedule-table">
          <thead>
            <tr>
              <th>Datum</th>
              <th>Dauer</th>
              <th>Fach</th>
              <th>Tagesziel</th>
            </tr>
          </thead>
          <tbody>
            {days.map((d, i) => (
              <tr key={i}>
                <td className="nowrap">{d.date}</td>
                <td className="nowrap">{d.duration}</td>
                <td>
                  <span className="badge">{d.subject}</span>
                </td>
                <td>{d.package || d.task || d.topics?.map((t) => t.title).join(', ')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
