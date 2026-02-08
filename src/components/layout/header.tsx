'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/auth-store';
import { useThemeStore } from '@/store/theme-store';
import { getModulesByRole } from '@/data/modules';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from '@/components/ui/sheet';
import {
    Menu,
    LogOut,
    Moon,
    Sun,
    Monitor,
    Users,
    Shield,
    Store,
    Settings,
    UserCheck,
    Package,
    Receipt,
    Sparkles,
    User,
} from 'lucide-react';
import { useState } from 'react';

const iconMap: { [key: string]: React.ComponentType<{ className?: string }> } = {
    Users,
    Shield,
    Store,
    Settings,
    UserCheck,
    Package,
    Receipt,
};

export function Header() {
    const pathname = usePathname();
    const router = useRouter();
    const { user, logout, isAuthenticated } = useAuthStore();
    const { mode, setMode } = useThemeStore();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const modules = user ? getModulesByRole(user.role) : [];

    const handleLogout = () => {
        logout();
        router.push('/signin');
    };

    const getInitials = (name: string) => {
        return name
            .split(' ')
            .map((n) => n[0])
            .join('')
            .toUpperCase()
            .slice(0, 2);
    };

    const cycleTheme = () => {
        if (mode === 'light') setMode('dark');
        else if (mode === 'dark') setMode('system');
        else setMode('light');
    };

    const ThemeIcon = mode === 'dark' ? Moon : mode === 'light' ? Sun : Monitor;

    return (
        <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="max-w-6xl mx-auto flex h-16 items-center justify-between px-4 md:px-6">
                {/* Logo */}
                <Link href={isAuthenticated ? '/dashboard' : '/'} className="flex items-center gap-2 group">
                    <div className="relative">
                        <div className="absolute -inset-1 bg-gradient-to-r from-primary via-primary/50 to-primary rounded-lg blur opacity-25 group-hover:opacity-75 transition duration-500" />
                        <div className="relative p-2 bg-primary rounded-lg">
                            <Sparkles className="h-5 w-5 text-primary-foreground" />
                        </div>
                    </div>
                    <span className="font-bold text-xl tracking-tight bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text">
                        my<span className="text-primary">Smart</span>Store
                    </span>
                </Link>


                {/* Right side actions */}
                <div className="flex items-center gap-2">
                    {/* Theme Toggle */}
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={cycleTheme}
                        className="h-9 w-9"
                        aria-label="Toggle theme"
                    >
                        <ThemeIcon className="h-4 w-4" />
                    </Button>

                    {isAuthenticated && user ? (
                        <>
                            {/* User Menu (Desktop) */}
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild className="hidden md:flex">
                                    <Button variant="ghost" className="relative h-9 w-9 rounded-full">
                                        <Avatar className="h-9 w-9">
                                            <AvatarFallback className="bg-primary text-primary-foreground text-sm font-medium">
                                                {getInitials(user.name)}
                                            </AvatarFallback>
                                        </Avatar>
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent className="w-56" align="end" forceMount>
                                    <DropdownMenuLabel className="font-normal">
                                        <div className="flex flex-col space-y-1">
                                            <p className="text-sm font-medium leading-none">{user.name}</p>
                                            <p className="text-xs leading-none text-muted-foreground">
                                                {user.email}
                                            </p>
                                            <p className="text-xs leading-none text-primary capitalize mt-1">
                                                {user.role}
                                            </p>
                                        </div>
                                    </DropdownMenuLabel>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem asChild className="cursor-pointer">
                                        <Link href="/dashboard/profile">
                                            <User className="mr-2 h-4 w-4" />
                                            <span>Profile</span>
                                        </Link>
                                    </DropdownMenuItem>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem onClick={handleLogout} className="text-destructive cursor-pointer">
                                        <LogOut className="mr-2 h-4 w-4" />
                                        Log out
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>

                            {/* Mobile Menu */}
                            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                                <SheetTrigger asChild className="md:hidden">
                                    <Button variant="ghost" size="icon" className="h-9 w-9">
                                        <Menu className="h-5 w-5" />
                                    </Button>
                                </SheetTrigger>
                                <SheetContent side="right" className="w-80">
                                    <SheetHeader>
                                        <SheetTitle className="flex items-center gap-2">
                                            <Avatar className="h-10 w-10">
                                                <AvatarFallback className="bg-primary text-primary-foreground">
                                                    {getInitials(user.name)}
                                                </AvatarFallback>
                                            </Avatar>
                                            <div className="text-left">
                                                <p className="text-sm font-medium">{user.name}</p>
                                                <p className="text-xs text-muted-foreground capitalize">{user.role}</p>
                                            </div>
                                        </SheetTitle>
                                    </SheetHeader>
                                    <nav className="flex flex-col gap-2 mt-6">
                                        {modules.map((module) => {
                                            const Icon = iconMap[module.icon];
                                            const isActive = pathname === module.path;
                                            return (
                                                <Link
                                                    key={module.id}
                                                    href={module.path}
                                                    onClick={() => setMobileMenuOpen(false)}
                                                >
                                                    <Button
                                                        variant={isActive ? 'default' : 'ghost'}
                                                        className="w-full justify-start gap-3"
                                                    >
                                                        {Icon && <Icon className="h-5 w-5" />}
                                                        {module.name}
                                                    </Button>
                                                </Link>
                                            );
                                        })}
                                        <div className="border-t border-border my-4" />
                                        <Link href="/dashboard/profile" onClick={() => setMobileMenuOpen(false)}>
                                            <Button variant="ghost" className="w-full justify-start gap-3">
                                                <User className="h-5 w-5" />
                                                My Profile
                                            </Button>
                                        </Link>
                                        <Button
                                            variant="ghost"
                                            className="w-full justify-start gap-3 text-destructive hover:text-destructive hover:bg-destructive/10"
                                            onClick={handleLogout}
                                        >
                                            <LogOut className="h-5 w-5" />
                                            Log out
                                        </Button>
                                    </nav>
                                </SheetContent>
                            </Sheet>
                        </>
                    ) : (
                        <div className="flex items-center gap-1 sm:gap-2">
                            {pathname === '/signup' ? (
                                <Link href="/signin">
                                    <Button size="sm">Sign In</Button>
                                </Link>
                            ) : pathname === '/signin' ? (
                                <Link href="/signup">
                                    <Button size="sm">Sign Up</Button>
                                </Link>
                            ) : (
                                <>
                                    <Link href="/signin" className="hidden sm:block">
                                        <Button variant="ghost" size="sm">
                                            Sign In
                                        </Button>
                                    </Link>
                                    <Link href="/signup">
                                        <Button size="sm">Sign Up</Button>
                                    </Link>
                                </>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}
