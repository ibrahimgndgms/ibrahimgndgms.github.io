export type Language = 'en' | 'tr';

export interface LocalizedText {
  en: string;
  tr: string;
}

export type ProjectCategory = 'abap-cloud' | 'integration' | 'classic-ui5';

export interface ArchNode {
  label: string;
  sublabel: LocalizedText;
  layer: 'source' | 'core' | 'service' | 'ui' | 'quality';
}

export interface ProjectScreenshot {
  src: string;
  caption: LocalizedText;
  tag: LocalizedText;
}

export interface TechnicalObjectRow {
  layer: LocalizedText;
  objectName: string;
  purpose: LocalizedText;
}

export interface BlueprintItem {
  label: string;
  detail: LocalizedText;
  badge?: string;
}

export interface ProjectDemoVideo {
  src: string;
  poster?: string;
  caption: LocalizedText;
}

export interface ProjectCaseStudy {
  id: string;
  category: ProjectCategory;
  categoryLabel: LocalizedText;
  badge: LocalizedText;
  badgeTone: 'blue' | 'emerald' | 'amber' | 'slate';
  date: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  shortSummary: LocalizedText;
  systemObject: string;
  isNda?: boolean;
  githubUrl?: string;
  challenge: LocalizedText;
  solution: LocalizedText;
  highlights: LocalizedText[];
  tags: string[];
  architectureFlow: ArchNode[];
  demoVideo?: ProjectDemoVideo;
  screenshots: ProjectScreenshot[];
  blueprintTitle?: LocalizedText;
  blueprintSubtitle?: LocalizedText;
  blueprintItems?: BlueprintItem[];
  technicalObjects: TechnicalObjectRow[];
  engineeringNotes: {
    title: LocalizedText;
    description: LocalizedText;
  }[];
  codeSnippet?: {
    title: LocalizedText;
    language: string;
    code: string;
  };
}

export interface TechGroup {
  subtitle: LocalizedText;
  items: string[];
}

export interface TechCategory {
  id: string;
  title: LocalizedText;
  badge: LocalizedText;
  description: LocalizedText;
  icon: 'cloud' | 'server' | 'terminal';
  groups: TechGroup[];
}

export interface SapCourse {
  code: string;
  title: string;
  level: 'Advanced' | 'Intermediate' | 'Beginner';
  date: LocalizedText;
  badgeUrl?: string;
}

export interface TimelineEntry {
  id: string;
  type: 'experience' | 'education';
  period: LocalizedText;
  role: LocalizedText;
  organization: LocalizedText;
  badge?: LocalizedText;
  isHighlight?: boolean;
  bullets: LocalizedText[];
  tags?: { en: string[]; tr: string[] };
}

export interface AchievementItem {
  title: LocalizedText;
  subtitle: LocalizedText;
  year: string;
}
