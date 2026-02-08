'use client';

import { useEffect, useState } from 'react';
import { useThemeStore } from '@/store/theme-store';
import { getThemeColorByName } from '@/data/themes';

export function ThemeProvider({ children }: { children: React.ReactNode }) {
    const { mode, colorScheme } = useThemeStore();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    useEffect(() => {
        if (!mounted) return;

        const root = document.documentElement;

        // Apply dark mode
        if (mode === 'dark') {
            root.classList.add('dark');
        } else if (mode === 'light') {
            root.classList.remove('dark');
        } else {
            // System preference
            const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            if (systemDark) {
                root.classList.add('dark');
            } else {
                root.classList.remove('dark');
            }
        }

        // Apply color scheme
        const themeColor = getThemeColorByName(colorScheme);
        if (themeColor) {
            root.style.setProperty('--primary', themeColor.primary);
            root.style.setProperty('--primary-foreground', themeColor.primaryForeground);
        }
    }, [mode, colorScheme, mounted]);

    // Listen for system theme changes
    useEffect(() => {
        if (!mounted || mode !== 'system') return;

        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
        const handleChange = (e: MediaQueryListEvent) => {
            if (e.matches) {
                document.documentElement.classList.add('dark');
            } else {
                document.documentElement.classList.remove('dark');
            }
        };

        mediaQuery.addEventListener('change', handleChange);
        return () => mediaQuery.removeEventListener('change', handleChange);
    }, [mode, mounted]);

    if (!mounted) {
        return <div className="min-h-screen bg-background" />;
    }

    return <>{children}</>;
}
