'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/auth-store';
import { useThemeStore } from '@/store/theme-store';
import { themeColors } from '@/data/themes';
import { ThemeMode } from '@/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import {
    ArrowLeft,
    Settings,
    Sun,
    Moon,
    Monitor,
    Palette,
    Check,
    Loader2,
} from 'lucide-react';
import Link from 'next/link';
import { toast } from 'sonner';

export default function SettingsPage() {
    const router = useRouter();
    const { user, isAuthenticated, isLoading } = useAuthStore();
    const { mode, colorScheme, setMode, setColorScheme } = useThemeStore();

    useEffect(() => {
        if (!isLoading && !isAuthenticated) {
            router.push('/signin');
        }
        // Only superadmin can access settings
        if (!isLoading && user && user.role !== 'superadmin') {
            router.push('/dashboard');
        }
    }, [isLoading, isAuthenticated, user, router]);

    if (isLoading) {
        return (
            <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center">
                <div className="text-center">
                    <Loader2 className="h-8 w-8 animate-spin mx-auto text-primary" />
                    <p className="mt-4 text-muted-foreground">Loading...</p>
                </div>
            </div>
        );
    }

    if (!user || user.role !== 'superadmin') {
        return null;
    }

    const themeModes: { value: ThemeMode; label: string; icon: typeof Sun }[] = [
        { value: 'light', label: 'Light', icon: Sun },
        { value: 'dark', label: 'Dark', icon: Moon },
        { value: 'system', label: 'System', icon: Monitor },
    ];

    const handleModeChange = (newMode: ThemeMode) => {
        setMode(newMode);
        toast.success(`Theme mode changed to ${newMode}`);
    };

    const handleColorChange = (colorName: string) => {
        setColorScheme(colorName);
        toast.success(`Color scheme changed to ${colorName}`);
    };

    return (
        <div className="min-h-[calc(100vh-4rem)] p-4 md:p-6 lg:p-8">
            <div className="max-w-4xl mx-auto">
                {/* Decorative Background */}
                <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
                    <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
                    <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
                </div>

                {/* Back Button */}
                <Link href="/dashboard" className="inline-block mb-6">
                    <Button variant="ghost" size="sm" className="gap-2">
                        <ArrowLeft className="h-4 w-4" />
                        Back to Dashboard
                    </Button>
                </Link>

                {/* Page Header */}
                <div className="flex items-start gap-4 mb-8">
                    <div className="p-4 rounded-xl bg-primary/10 shrink-0">
                        <Settings className="h-8 w-8 text-primary" />
                    </div>
                    <div>
                        <h1 className="text-2xl md:text-3xl font-bold">Settings</h1>
                        <p className="text-muted-foreground mt-1">
                            Customize your application appearance and preferences
                        </p>
                    </div>
                </div>

                <div className="space-y-6">
                    {/* Theme Mode Card */}
                    <Card className="border-border/50">
                        <CardHeader>
                            <div className="flex items-center gap-3">
                                <div className="p-2 rounded-lg bg-primary/10">
                                    <Palette className="h-5 w-5 text-primary" />
                                </div>
                                <div>
                                    <CardTitle className="text-lg">Theme Mode</CardTitle>
                                    <CardDescription>
                                        Choose between light, dark, or system theme
                                    </CardDescription>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-3 gap-3">
                                {themeModes.map((themeMode) => {
                                    const Icon = themeMode.icon;
                                    const isActive = mode === themeMode.value;
                                    return (
                                        <button
                                            key={themeMode.value}
                                            onClick={() => handleModeChange(themeMode.value)}
                                            className={`
                        relative p-4 rounded-xl border-2 transition-all duration-200
                        flex flex-col items-center gap-2
                        ${isActive
                                                    ? 'border-primary bg-primary/5'
                                                    : 'border-border hover:border-primary/30 hover:bg-muted/50'
                                                }
                      `}
                                        >
                                            {isActive && (
                                                <div className="absolute top-2 right-2">
                                                    <Check className="h-4 w-4 text-primary" />
                                                </div>
                                            )}
                                            <Icon className={`h-6 w-6 ${isActive ? 'text-primary' : 'text-muted-foreground'}`} />
                                            <span className={`text-sm font-medium ${isActive ? 'text-foreground' : 'text-muted-foreground'}`}>
                                                {themeMode.label}
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Color Scheme Card */}
                    <Card className="border-border/50">
                        <CardHeader>
                            <div className="flex items-center gap-3">
                                <div className="p-2 rounded-lg bg-primary/10">
                                    <Palette className="h-5 w-5 text-primary" />
                                </div>
                                <div>
                                    <CardTitle className="text-lg">Color Scheme</CardTitle>
                                    <CardDescription>
                                        Select your preferred accent color throughout the application
                                    </CardDescription>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-4 sm:grid-cols-8 gap-3">
                                {themeColors.map((color) => {
                                    const isActive = colorScheme === color.name;
                                    return (
                                        <button
                                            key={color.name}
                                            onClick={() => handleColorChange(color.name)}
                                            className="group flex flex-col items-center gap-2"
                                            title={color.name}
                                        >
                                            <div
                                                className={`
                          relative w-10 h-10 sm:w-12 sm:h-12 rounded-full transition-all duration-200
                          flex items-center justify-center
                          ${isActive
                                                        ? 'ring-2 ring-offset-2 ring-offset-background'
                                                        : 'hover:scale-110'
                                                    }
                        `}
                                                style={{
                                                    backgroundColor: color.hex,
                                                    '--tw-ring-color': isActive ? color.hex : undefined,
                                                } as React.CSSProperties}
                                            >
                                                {isActive && (
                                                    <Check className="h-5 w-5 text-white" />
                                                )}
                                            </div>
                                            <span className={`
                        text-xs font-medium hidden sm:block
                        ${isActive ? 'text-foreground' : 'text-muted-foreground'}
                      `}>
                                                {color.name}
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Additional Settings Card */}
                    <Card className="border-border/50">
                        <CardHeader>
                            <div className="flex items-center gap-3">
                                <div className="p-2 rounded-lg bg-primary/10">
                                    <Settings className="h-5 w-5 text-primary" />
                                </div>
                                <div>
                                    <CardTitle className="text-lg">Preferences</CardTitle>
                                    <CardDescription>
                                        Configure additional application settings
                                    </CardDescription>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center justify-between py-2">
                                <div className="space-y-0.5">
                                    <Label className="text-sm font-medium">Compact Mode</Label>
                                    <p className="text-xs text-muted-foreground">
                                        Reduce spacing and padding for more content
                                    </p>
                                </div>
                                <Switch />
                            </div>
                            <div className="flex items-center justify-between py-2 border-t border-border/50">
                                <div className="space-y-0.5">
                                    <Label className="text-sm font-medium">Animations</Label>
                                    <p className="text-xs text-muted-foreground">
                                        Enable/disable UI animations
                                    </p>
                                </div>
                                <Switch defaultChecked />
                            </div>
                            <div className="flex items-center justify-between py-2 border-t border-border/50">
                                <div className="space-y-0.5">
                                    <Label className="text-sm font-medium">Sound Effects</Label>
                                    <p className="text-xs text-muted-foreground">
                                        Play sounds for notifications and actions
                                    </p>
                                </div>
                                <Switch />
                            </div>
                        </CardContent>
                    </Card>

                    {/* Info Card */}
                    <Card className="border-border/50 border-dashed bg-muted/20">
                        <CardContent className="py-4">
                            <p className="text-sm text-muted-foreground text-center">
                                Theme preferences are saved locally and will persist across sessions.
                            </p>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
