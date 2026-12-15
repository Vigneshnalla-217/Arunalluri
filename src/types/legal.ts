export type Language = 'en' | 'te';

export type ThemeMode = 'light' | 'dark';

export type TextSize = 'normal' | 'large' | 'xlarge';

export interface BilingualText {
  en: string;
  te: string;
}

export interface FaqItem {
  question: BilingualText;
  answer: BilingualText;
}

export interface PracticeArea {
  id: string;
  slug: string;
  seoTitle: BilingualText;
  seoDescription: BilingualText;
  indexLabel: string;
  title: BilingualText;
  shortSummary: BilingualText;
  plainExplanation: BilingualText;
  subMatters: BilingualText[];
  commonQuestions: FaqItem[];
  documentsToBring: BilingualText[];
  confidentialityNotice?: BilingualText;
  courtForum: BilingualText;
  image?: string;
  imageAlt?: BilingualText;
}

export interface InsightArticle {
  slug: string;
  category: BilingualText;
  publishedLabel: BilingualText;
  readTime: BilingualText;
  title: BilingualText;
  summary: BilingualText;
  seoDescription?: BilingualText;
  paragraphs: BilingualText[];
  keyTakeaways: BilingualText[];
}

export interface QuizQuestion {
  id: string;
  question: BilingualText;
  options: {
    id: string;
    label: BilingualText;
    suggestedAreaId?: string;
    urgencyHint?: 'immediate' | 'soon' | 'general';
  }[];
}

export interface TemplateItem {
  id: string;
  title: BilingualText;
  description: BilingualText;
  filename: string;
  content: string;
}

export interface BookingPrefill {
  matterType?: string;
  description?: string;
  urgency?: 'immediate' | 'soon' | 'general';
}

export interface SocialLinks {
  instagram: string;
  instagramHandle: string;
}

export type GalleryPhotoCategory = 'Chamber' | 'High Court' | 'Consultations' | 'Updates';

export interface GalleryPhoto {
  id: string;
  title: string;
  caption: string;
  category: GalleryPhotoCategory;
  imageUrl: string;
  storagePath?: string;
  createdAt: string;
  alt?: string;
  isDefault?: boolean;
}
