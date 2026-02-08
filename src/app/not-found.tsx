"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Home, ArrowLeft, Search } from 'lucide-react';

export default function NotFoundPage() {
    return (
        <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-4">
            <div className="text-center max-w-md">
                {/* Decorative Background */}
                <div className="absolute inset-0 -z-10 overflow-hidden">
                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
                </div>

                {/* 404 Number */}
                <div className="relative mb-8">
                    <div className="text-[150px] md:text-[200px] font-black text-primary/10 leading-none select-none">
                        404
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="p-4 rounded-full bg-primary/10 backdrop-blur-sm">
                            <Search className="h-12 w-12 md:h-16 md:w-16 text-primary" />
                        </div>
                    </div>
                </div>

                {/* Content */}
                <h1 className="text-2xl md:text-3xl font-bold mb-3">Page Not Found</h1>
                <p className="text-muted-foreground mb-8 leading-relaxed">
                    Oops! The page you&apos;re looking for doesn&apos;t exist or has been moved.
                    Let&apos;s get you back on track.
                </p>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <Link href="/">
                        <Button className="w-full sm:w-auto gap-2">
                            <Home className="h-4 w-4" />
                            Go Home
                        </Button>
                    </Link>
                    <Button
                        variant="outline"
                        className="w-full sm:w-auto gap-2"
                        onClick={() => window.history.back()}
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Go Back
                    </Button>
                </div>

                {/* Helpful Links */}
                <div className="mt-12 pt-8 border-t border-border">
                    <p className="text-sm text-muted-foreground mb-3">Looking for something specific?</p>
                    <div className="flex flex-wrap gap-2 justify-center">
                        <Link href="/signin">
                            <Button variant="ghost" size="sm">Sign In</Button>
                        </Link>
                        <Link href="/signup">
                            <Button variant="ghost" size="sm">Sign Up</Button>
                        </Link>
                        <Link href="/terms">
                            <Button variant="ghost" size="sm">Terms</Button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
