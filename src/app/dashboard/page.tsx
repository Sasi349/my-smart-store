'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/auth-store';
import { getModulesByRole } from '@/data/modules';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
    Users,
    Shield,
    Store,
    Settings,
    UserCheck,
    Package,
    Receipt,
    ArrowRight,
    Loader2,
} from 'lucide-react';

const iconMap: { [key: string]: React.ComponentType<{ className?: string }> } = {
    Users,
    Shield,
    Store,
    Settings,
    UserCheck,
    Package,
    Receipt,
};

export default function DashboardPage() {
    const router = useRouter();
    const { user, isAuthenticated, isLoading } = useAuthStore();

    useEffect(() => {
        if (!isLoading && !isAuthenticated) {
            router.push('/signin');
        }
    }, [isLoading, isAuthenticated, router]);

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

    if (!user) {
        return null;
    }

    const modules = getModulesByRole(user.role);

    return (
        <div className="min-h-[calc(100vh-4rem)] p-4 md:p-6 lg:p-8">
            <div className="max-w-6xl mx-auto">
                {/* Decorative Background */}
                <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
                    <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
                    <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
                </div>

                {/* Welcome Section */}
                <div className="mb-8">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div>
                            <h1 className="text-2xl md:text-3xl font-bold">
                                Welcome back, <span className="text-primary">{user.name.split(' ')[0]}</span>! 👋
                            </h1>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="text-xs font-medium px-3 py-1 rounded-full bg-primary/10 text-primary capitalize">
                                {user.role}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Modules Grid */}
                <div className="mb-8">
                    {/* <h2 className="text-lg font-semibold mb-4">Your Modules</h2> */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {modules.map((module) => {
                            const Icon = iconMap[module.icon];
                            return (
                                <Link key={module.id} href={module.path}>
                                    <Card className="h-full border-border/50 transition-all duration-300 hover:shadow-lg hover:border-primary/30 hover:-translate-y-1 group cursor-pointer">
                                        <CardHeader className="pb-2">
                                            <div className="flex items-start justify-between">
                                                <div className="p-3 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
                                                    {Icon && <Icon className="h-6 w-6 text-primary" />}
                                                </div>
                                                <ArrowRight className="h-5 w-5 text-muted-foreground opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                                            </div>
                                            <CardTitle className="text-lg mt-3">{module.name}</CardTitle>
                                            <CardDescription className="text-sm">
                                                {module.description}
                                            </CardDescription>
                                        </CardHeader>
                                        <CardContent className="pt-0">
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                className="p-0 h-auto text-primary hover:text-primary/80 hover:bg-transparent"
                                            >
                                                Open Module
                                                <ArrowRight className="ml-1 h-3 w-3" />
                                            </Button>
                                        </CardContent>
                                    </Card>
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
}
