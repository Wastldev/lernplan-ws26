import { ModuleId, TopicLesson } from '../types/learning';
import { GP1_LESSONS } from './gp1';
import { MG1_ALGEBRA_LESSONS } from './mg1-linalg';
import { MG1_ANALYSIS_LESSONS } from './mg1-analysis';
import { INF1_LESSONS } from './inf1';

export interface ModuleMeta {
  id: ModuleId;
  name: string;
  shortName: string;
  examDate: string; // YYYY-MM-DD
  examLabel: string;
  color: string;
  badgeClass: string;
}

export const MODULES: ModuleMeta[] = [
  {
    id: 'gp1',
    name: 'Grundlagen der Programmierung 1 (C)',
    shortName: 'GP1',
    examDate: '2027-01-16',
    examLabel: '16.01.2027',
    color: '#3b82f6',
    badgeClass: 'badge-gp1',
  },
  {
    id: 'mg1_algebra',
    name: 'MG1: Lineare Algebra & Logik',
    shortName: 'MG1 Algebra',
    examDate: '2027-01-18',
    examLabel: '18.01.2027',
    color: '#8b5cf6',
    badgeClass: 'badge-mg1',
  },
  {
    id: 'mg1_analysis',
    name: 'MG1: Analysis & Differentialrechnung',
    shortName: 'MG1 Analysis',
    examDate: '2027-01-18',
    examLabel: '18.01.2027',
    color: '#a855f7',
    badgeClass: 'badge-mg1',
  },
  {
    id: 'mg1_mue',
    name: 'MG1: Mathematische Übungen (MÜ)',
    shortName: 'MG1 MÜ',
    examDate: '2027-01-18',
    examLabel: '18.01.2027',
    color: '#ec4899',
    badgeClass: 'badge-mue',
  },
  {
    id: 'inf1',
    name: 'Informatik 1 (Digitaltechnik, Rechner, Automaten)',
    shortName: 'INF1',
    examDate: '2027-01-28',
    examLabel: '28.01.2027',
    color: '#10b981',
    badgeClass: 'badge-inf1',
  },
];

export { GP1_LESSONS, MG1_ALGEBRA_LESSONS, MG1_ANALYSIS_LESSONS, INF1_LESSONS };

export const CURRICULUM: TopicLesson[] = [
  ...GP1_LESSONS,
  ...MG1_ALGEBRA_LESSONS,
  ...MG1_ANALYSIS_LESSONS,
  ...INF1_LESSONS,
];
