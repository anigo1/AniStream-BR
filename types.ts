export interface Anime {
  id: string;
  title: string;
  thumbnail: string;
  cover: string;
  description: string;
  rating: number;
  year: number;
  genres: string[];
  dubbed: boolean;
}

export interface Episode {
  id: string;
  title: string;
  number: number;
  thumbnail: string;
  duration: string;
  videoUrl: string; // Simulated URL
}

export enum ViewState {
  HOME = 'HOME',
  PLAYER = 'PLAYER',
  SEARCH = 'SEARCH',
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isLoading?: boolean;
}
