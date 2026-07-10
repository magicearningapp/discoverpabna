export interface Article {
  id: string;
  title: string;
  titleEn?: string;
  excerpt: string;
  content: string;
  category: string;
  image: string;
  author: string;
  date: string;
  readTime: string;
  tags: string[];
  featured?: boolean;
  extraImages?: string[];
  createdAt?: number;
  views?: number;
  shares?: number;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: (string | number)[];
  answer: string | number;
  explainer: string;
}

export interface Comment {
  id: string;
  articleId: string;
  author: string;
  avatar?: string;
  text: string;
  date: string;
}

export interface TickerItem {
  id: string;
  text: string;
  isImportant?: boolean;
}

export interface ViewerSubmission {
  id: string;
  title: string;
  content: string;
  author: string;
  date: string;
  category: string;
  approved: boolean;
  createdAt: number;
  image?: string;
  mobile?: string;
  email?: string;
  views?: number;
}

export interface SiteSettings {
  id: string;
  facebookPageUrl: string;
  facebookGroupUrl: string;
  instagramUrl?: string;
  youtubeUrl?: string;
  contactEmail?: string;
  headerSliderImages?: string[];
}

export interface Subscriber {
  id: string; // usually the email or sanitized email
  email: string;
  createdAt: number;
}



