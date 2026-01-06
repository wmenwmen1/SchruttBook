export type Language = 'en' | 'de';

export interface NavData {
  home: string;
  authors: string;
  content: string;
  buyNow: string;
}

export interface HomeContent {
  title: string;
  subtitle: string;
  coreMessageTitle: string;
  coreMessageText: string;
  goalTitle: string;
  goalText: string;
  analogyTitle: string;
  analogyText: string;
}

export interface Author {
  name: string;
  bio: string;
  image: string;
}

export interface ContentSection {
  title: string;
  items: string[];
}

export interface AppContent {
  nav: NavData;
  home: HomeContent;
  authors: {
    title: string;
    list: Author[];
  };
  content: {
    title: string;
    description: string;
    sections: ContentSection[];
  };
}