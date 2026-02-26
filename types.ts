
export type Language = 'en' | 'si';

export enum UserRole {
  ADMIN = 'admin',
  USER = 'user'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
}

export interface Post {
  id: string;
  title: string;
  slug: string;
  content: string;
  language: Language;
  categoryId: string;
  tags: string[];
  image: string;
  views: number;
  featured: boolean;
  createdAt: string;
  authorId: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  loading: boolean;
  error: string | null;
}

export interface RootState {
  auth: AuthState;
  posts: {
    items: Post[];
    categories: Category[];
    loading: boolean;
    error: string | null;
    currentLanguage: Language;
    isDarkMode: boolean;
  };
}
