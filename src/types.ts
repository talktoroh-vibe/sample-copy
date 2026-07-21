export interface Article {
  id: string;
  title: string;
  subtitle?: string;
  summary?: string;
  bullets?: string[];
  content: string;
  category: string; // e.g. "world", "politics", "business", "opinion", "health", "style", "travel", "sports", "arts", "movies", "immigration"
  byline?: string;
  date?: string;
  image?: string;
  caption?: string;
  readTime?: string;
  isLive?: boolean;
  isHero?: boolean;
  isMainLead?: boolean;
  isSecondary?: boolean;
}

export interface NewsTip {
  id: string;
  name: string;
  email: string;
  tipText: string;
  submittedAt: string;
}

export type SectionType = "world" | "politics" | "business" | "opinion" | "health" | "style" | "travel";
