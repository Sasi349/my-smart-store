'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Construction } from 'lucide-react';
import Link from 'next/link';

interface ModulePageProps {
    title: string;
    description: string;
    icon: React.ReactNode;
}

export function ModulePage({ title, description, icon }: ModulePageProps) {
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

                {/* Module Header */}
                <div className="flex items-start gap-4 mb-8">
                    <div className="p-4 rounded-xl bg-primary/10 shrink-0">
                        {icon}
                    </div>
                    <div>
                        <h1 className="text-2xl md:text-3xl font-bold">{title}</h1>
                        <p className="text-muted-foreground mt-1">{description}</p>
                    </div>
                </div>

                {/* Coming Soon Card */}
                <Card className="border-border/50 border-dashed">
                    <CardContent className="flex flex-col items-center justify-center py-16 px-4 text-center">
                        <div className="relative mb-6">
                            <div className="absolute -inset-4 bg-primary/10 rounded-full blur-xl" />
                            <div className="relative p-4 rounded-full bg-primary/10">
                                <Construction className="h-12 w-12 text-primary" />
                            </div>
                        </div>
                        <h2 className="text-xl font-semibold mb-2">Coming Soon</h2>
                        <p className="text-muted-foreground max-w-md">
                            This module is currently under development. We&apos;re working hard to bring you
                            an amazing experience. Check back soon!
                        </p>
                        <div className="flex items-center gap-2 mt-6">
                            <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                            <span className="text-sm text-muted-foreground">In Development</span>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
