import { ThemeColor } from '@/types';

export const themeColors: ThemeColor[] = [
    {
        name: 'Zinc',
        primary: 'oklch(0.21 0.006 285.885)',
        primaryForeground: 'oklch(0.985 0 0)',
        accent: 'oklch(0.967 0.001 286.375)',
        hex: '#27272a',
    },
    {
        name: 'Rose',
        primary: 'oklch(0.645 0.246 16.439)',
        primaryForeground: 'oklch(0.985 0 0)',
        accent: 'oklch(0.95 0.05 16)',
        hex: '#e11d48',
    },
    {
        name: 'Blue',
        primary: 'oklch(0.546 0.245 262.881)',
        primaryForeground: 'oklch(0.985 0 0)',
        accent: 'oklch(0.95 0.05 262)',
        hex: '#2563eb',
    },
    {
        name: 'Green',
        primary: 'oklch(0.527 0.154 150.069)',
        primaryForeground: 'oklch(0.985 0 0)',
        accent: 'oklch(0.95 0.05 150)',
        hex: '#16a34a',
    },
    {
        name: 'Orange',
        primary: 'oklch(0.646 0.222 41.116)',
        primaryForeground: 'oklch(0.985 0 0)',
        accent: 'oklch(0.95 0.05 41)',
        hex: '#ea580c',
    },
    {
        name: 'Violet',
        primary: 'oklch(0.606 0.25 292.717)',
        primaryForeground: 'oklch(0.985 0 0)',
        accent: 'oklch(0.95 0.05 292)',
        hex: '#7c3aed',
    },
    {
        name: 'Cyan',
        primary: 'oklch(0.609 0.126 200.026)',
        primaryForeground: 'oklch(0.985 0 0)',
        accent: 'oklch(0.95 0.05 200)',
        hex: '#0891b2',
    },
    {
        name: 'Emerald',
        primary: 'oklch(0.596 0.145 163.225)',
        primaryForeground: 'oklch(0.985 0 0)',
        accent: 'oklch(0.95 0.05 163)',
        hex: '#059669',
    },
];

export const getThemeColorByName = (name: string): ThemeColor | undefined => {
    return themeColors.find((t) => t.name.toLowerCase() === name.toLowerCase());
};
