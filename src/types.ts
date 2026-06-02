export type Category = 'logo' | 'banner' | 'business-card' | 'social-media' | 'flyer';

export interface PortfolioItem {
  id: string;
  title: string;
  category: Category;
  emoji: string;
  imgUrl: string | null;
  desc: string;
  tools: string;
  views: number;
  likes: number;
  popular: boolean;
  visible: boolean;
  createdAt: any; // Firestore Timestamp
}

export interface UserMessage {
  id?: string;
  name: string;
  email?: string;
  service: string;
  msg: string;
  userEmail?: string;
  time: string;
  timestamp?: any;
}

export interface StudioSettings {
  name: string;
  studio: string;
  wa: string;
  location: string;
  available: boolean;
}

export type AuthTab = 'login' | 'signup';
export type UserPanelTab = 'overview' | 'liked' | 'message';
export type AdminPortalTab = 'analytics' | 'upload' | 'manage' | 'messages' | 'settings';

export type ToastType = 'ok' | 'err';

export interface ToastState {
  message: string;
  type: ToastType;
  visible: boolean;
}
