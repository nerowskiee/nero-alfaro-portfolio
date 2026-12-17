export type Lang = 'en' | 'id';

export interface ProfileData {
  name: string;
  identity: string;
  identityId: string;
  positioning: string;
  positioningId: string;
  school: string;
  grade: string;
  tagline: string;
  taglineId: string;
  about: { en: string[]; id: string[] };
}

export interface EducationItem {
  id: string;
  institution: string;
  detail: string;
  detailId: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  level: string;
  levelId: string;
  description: string;
  descriptionId: string;
  certificateLabel: string;
  certificateLabelId: string;
  medalLabel: string;
  medalLabelId: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  description: string;
  descriptionId: string;
  tools: string[];
  placeholderLabel: string;
  placeholderLabelId: string;
  image?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  titleId: string;
  items: string[];
}

export interface RoadmapItem {
  step: number;
  title: string;
  titleId: string;
  description: string;
  descriptionId: string;
}
