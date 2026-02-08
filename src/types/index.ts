// User types
export type UserRole = 'superadmin' | 'storeadmin';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
  mobile?: string; // Optional initially to avoid breaking existing mocks immediately
  address?: string; // Optional initially
  companyName?: string;
  gstin?: string;
  pan?: string;
  accountNumber?: string;
  accountName?: string;
}

// Theme types
export type ThemeMode = 'light' | 'dark' | 'system';

export interface ThemeColor {
  name: string;
  primary: string;
  primaryForeground: string;
  accent: string;
  hex: string;
}

export interface ThemeSettings {
  mode: ThemeMode;
  colorScheme: string;
}

// Module types
export interface Module {
  id: string;
  name: string;
  icon: string;
  path: string;
  description: string;
}

// Auth context
export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}
