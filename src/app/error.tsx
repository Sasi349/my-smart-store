'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { AlertTriangle, RefreshCw, Home } from 'lucide-react';
import Link from 'next/link';

export default function ErrorPage({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        // Log the error to an error reporting service
        console.error(error);
    }, [error]);

    return (
        <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-4">
            <div className="text-center max-w-md">
                {/* Decorative Background */}
                <div className="absolute inset-0 -z-10 overflow-hidden">
                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-destructive/5 rounded-full blur-3xl" />
                </div>

                {/* Error Icon */}
                <div className="mb-8 inline-flex">
                    <div className="relative">
                        <div className="absolute -inset-2 bg-destructive/20 rounded-full blur-xl animate-pulse" />
                        <div className="relative p-6 rounded-full bg-destructive/10 border border-destructive/20">
                            <AlertTriangle className="h-12 w-12 md:h-16 md:w-16 text-destructive" />
                        </div>
                    </div>
                </div>

                {/* Content */}
                <h1 className="text-2xl md:text-3xl font-bold mb-3">Something Went Wrong</h1>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                    We encountered an unexpected error. Our team has been notified and is working to fix it.
                </p>

                {error.digest && (
                    <p className="text-xs text-muted-foreground mb-8 font-mono bg-muted/50 rounded px-3 py-2 inline-block">
                        Error ID: {error.digest}
                    </p>
                )}

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <Button onClick={reset} className="gap-2">
                        <RefreshCw className="h-4 w-4" />
                        Try Again
                    </Button>
                    <Link href="/">
                        <Button variant="outline" className="w-full sm:w-auto gap-2">
                            <Home className="h-4 w-4" />
                            Go Home
                        </Button>
                    </Link>
                </div>

                {/* Help Text */}
                <div className="mt-12 pt-8 border-t border-border">
                    <p className="text-sm text-muted-foreground">
                        If this problem persists, please contact{' '}
                        <a href="mailto:support@mysmartstore.com" className="text-primary hover:underline">
                            support@mysmartstore.com
                        </a>
                    </p>
                </div>
            </div>
        </div>
    );
}
