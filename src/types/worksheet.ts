export type AudienceRole = 'ortu' | 'guru';

export type SubjectKey = 'mtk' | 'bindo' | 'pancasila';

export type BenefitIconName =
  | 'eye'
  | 'tablet'
  | 'clock'
  | 'printer'
  | 'layers'
  | 'monitor';

export interface RoleBenefit {
  id: string;
  icon: BenefitIconName;
  title: string;
  desc: string;
}

export interface SubjectDetail {
  key: SubjectKey;
  tabLabel: string;
  badge: string;
  pages: number;
  chaptersCount: string;
  title: string;
  desc: string;
  imageSrc: string;
  imageAlt: string;
  points: string[];
  chapters: string[];
}

export interface SpecRow {
  aspect: string;
  freeEdition: string;
  fullBundle: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface PenColorOption {
  hex: string;
  label: string;
  swatchClass: string;
}

export interface HeroStat {
  value: string;
  label: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface Point {
  x: number;
  y: number;
}

export interface Stroke {
  color: string;
  width: number;
  points: Point[];
}

export interface CurriculumPillar {
  number: string;
  title: string;
  desc: string;
}

export interface CurriculumBookMapping {
  subject: string;
  pages: string;
  officialReference: string;
  scope: string;
  chapters: string[];
}

export interface SemesterSchedule {
  semester: string;
  period: string;
  plan: string[];
}
