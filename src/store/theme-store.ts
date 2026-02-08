'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { ThemeMode } from '@/types';

interface ThemeStore {
    mode: ThemeMode;
    colorScheme: string;
    setMode: (mode: ThemeMode) => void;
    setColorScheme: (colorScheme: string) => void;
}

export const useThemeStore = create<ThemeStore>()(
    persist(
        (set) => ({
            mode: 'system',
            colorScheme: 'Zinc',
            setMode: (mode) => set({ mode }),
            setColorScheme: (colorScheme) => set({ colorScheme }),
        }),
        {
            name: 'theme-storage',
        }
    )
);
