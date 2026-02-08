'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuthStore } from '@/store/auth-store';
import { validateUser } from '@/data/users';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Eye, EyeOff, Sparkles, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

export default function SignInPage() {
    const router = useRouter();
    const { login } = useAuthStore();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        // Simulate network delay
        await new Promise((resolve) => setTimeout(resolve, 800));

        const user = validateUser(email, password);
        if (user) {
            login(user);
            toast.success(`Welcome back, ${user.name}!`);
            router.push('/dashboard');
        } else {
            toast.error('Invalid email or password');
        }

        setIsLoading(false);
    };

    return (
        <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                {/* Decorative Background */}
                <div className="absolute inset-0 -z-10 overflow-hidden">
                    <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
                    <div className="absolute right-0 bottom-0 translate-x-1/2 translate-y-1/2 w-[400px] h-[400px] bg-primary/10 rounded-full blur-3xl" />
                </div>

                <Card className="border-border/50 shadow-xl bg-card/80 backdrop-blur">
                    <CardHeader className="text-center space-y-4">
                        <div className="mx-auto">
                            <div className="relative inline-block">
                                <div className="absolute -inset-1 bg-gradient-to-r from-primary/50 via-primary to-primary/50 rounded-xl blur opacity-50" />
                                <div className="relative p-3 bg-primary rounded-xl">
                                    <Sparkles className="h-8 w-8 text-primary-foreground" />
                                </div>
                            </div>
                        </div>
                        <div>
                            <CardTitle className="text-2xl font-bold">Welcome Back</CardTitle>
                            <CardDescription className="mt-2">
                                Sign in to access your dashboard
                            </CardDescription>
                        </div>
                    </CardHeader>
                    <form onSubmit={handleSubmit}>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="email">Email</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="Enter your email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    className="h-11"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="password">Password</Label>
                                <div className="relative">
                                    <Input
                                        id="password"
                                        type={showPassword ? 'text' : 'password'}
                                        placeholder="Enter your password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                        className="h-11 pr-10"
                                    />
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="icon"
                                        className="absolute right-0 top-0 h-11 w-11 hover:bg-transparent"
                                        onClick={() => setShowPassword(!showPassword)}
                                    >
                                        {showPassword ? (
                                            <EyeOff className="h-4 w-4 text-muted-foreground" />
                                        ) : (
                                            <Eye className="h-4 w-4 text-muted-foreground" />
                                        )}
                                    </Button>
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter className="flex flex-col gap-4 pt-6">
                            <Button type="submit" className="w-full h-11" disabled={isLoading}>
                                {isLoading ? (
                                    <>
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                        Signing in...
                                    </>
                                ) : (
                                    'Sign In'
                                )}
                            </Button>
                            <p className="text-sm text-muted-foreground text-center">
                                Don&apos;t have an account?{' '}
                                <Link href="/signup" className="text-primary hover:underline font-medium">
                                    Sign up
                                </Link>
                            </p>
                        </CardFooter>
                    </form>
                </Card>

                {/* Demo Credentials */}
                <Card className="mt-4 border-dashed border-primary/30 bg-primary/5 hidden">
                    <CardContent className="pt-4">
                        <p className="text-xs text-muted-foreground text-center mb-2 font-medium">
                            Demo Credentials
                        </p>
                        <div className="flex flex-col sm:grid sm:grid-cols-2 gap-2 text-xs">
                            <div className="p-2 rounded bg-background/50">
                                <p className="font-medium text-foreground">Super Admin</p>
                                <p className="text-muted-foreground text-[11px] truncate">superadmin@gmail.com</p>
                            </div>
                            <div className="p-2 rounded bg-background/50">
                                <p className="font-medium text-foreground">Store Admin</p>
                                <p className="text-muted-foreground text-[11px] truncate">storeadmin@gmail.com</p>
                            </div>
                        </div>
                        <p className="text-xs text-muted-foreground text-center mt-2">
                            Password: <code className="bg-background/50 px-1 rounded">Test@1234</code>
                        </p>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
