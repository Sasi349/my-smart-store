'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/auth-store';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Sparkles,
  ArrowRight,
  Shield,
  Store,
  BarChart3,
  Users,
  Package,
  Receipt,
  Zap,
  Lock,
  Globe,
  Loader2,
} from 'lucide-react';

export default function HomePage() {
  const router = useRouter();
  const { isAuthenticated, isLoading } = useAuthStore();

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      router.push('/dashboard');
    }
  }, [isLoading, isAuthenticated, router]);

  if (isLoading) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (isAuthenticated) {
    return null;
  }

  const features = [
    {
      icon: Users,
      title: 'User Management',
      description: 'Complete control over user accounts, roles, and permissions.',
    },
    {
      icon: Store,
      title: 'Store Operations',
      description: 'Manage multiple store locations from a single dashboard.',
    },
    {
      icon: Package,
      title: 'Product Catalog',
      description: 'Organize and track your entire product inventory.',
    },
    {
      icon: Receipt,
      title: 'Billing System',
      description: 'Streamlined invoicing and payment processing.',
    },
    {
      icon: Shield,
      title: 'Role Permissions',
      description: 'Granular access control for different user roles.',
    },
    {
      icon: BarChart3,
      title: 'Analytics',
      description: 'Real-time insights and business intelligence.',
    },
  ];

  const highlights = [
    { icon: Zap, text: 'Lightning Fast' },
    { icon: Lock, text: 'Secure' },
    { icon: Globe, text: 'Cloud-Based' },
  ];

  return (
    <div className="min-h-[calc(100vh-4rem)]">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-12 md:py-24 lg:py-32">
        {/* Decorative Background */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 translate-x-1/2 translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl" />
          {/* Grid Pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,theme(colors.border)_1px,transparent_1px),linear-gradient(to_bottom,theme(colors.border)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_110%)] opacity-30" />
        </div>

        <div className="container px-4 md:px-6 mx-auto">
          <div className="flex flex-col items-center text-center space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-sm text-primary">
              <Sparkles className="h-4 w-4" />
              Smart Retail Solution
            </div>

            {/* Heading */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight max-w-4xl">
              Manage Your Retail Business with{' '}
              <span className="text-primary relative">
                Intelligence
                <svg
                  className="absolute -bottom-2 left-0 w-full h-3 text-primary/30"
                  viewBox="0 0 200 12"
                  fill="currentColor"
                  preserveAspectRatio="none"
                >
                  <path d="M0 8 Q50 0, 100 8 T200 8 L200 12 L0 12 Z" />
                </svg>
              </span>
            </h1>

            {/* Description */}
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
              A comprehensive retail management platform that empowers businesses to streamline
              operations, manage teams, and drive growth - all from one powerful dashboard.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/signup">
                <Button size="lg" className="gap-2 h-12 px-8 text-base">
                  Get Started Free
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/signin">
                <Button size="lg" variant="outline" className="h-12 px-8 text-base">
                  Sign In
                </Button>
              </Link>
            </div>

            {/* Highlights */}
            <div className="flex items-center gap-6 pt-4">
              {highlights.map((highlight, index) => {
                const Icon = highlight.icon;
                return (
                  <div key={index} className="flex items-center gap-2 text-muted-foreground">
                    <Icon className="h-4 w-4 text-primary" />
                    <span className="text-sm">{highlight.text}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Everything You Need
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Powerful features designed to help you manage every aspect of your retail business
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={index}
                  className="border-border/50 bg-card/80 backdrop-blur transition-all duration-300 hover:shadow-lg hover:border-primary/30 hover:-translate-y-1 group"
                >
                  <CardContent className="p-6">
                    <div className="p-3 rounded-xl bg-primary/10 inline-block mb-4 group-hover:bg-primary/20 transition-colors">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24">
        <div className="container px-4 md:px-6 mx-auto">
          <Card className="border-border/50 bg-gradient-to-br from-primary/5 via-card to-primary/5 overflow-hidden">
            <CardContent className="p-8 md:p-12 text-center relative">
              {/* Background Decoration */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-primary/10 rounded-full blur-3xl" />

              <div className="relative">
                <div className="inline-flex items-center justify-center mb-6">
                  <div className="relative">
                    <div className="absolute -inset-2 bg-gradient-to-r from-primary/50 via-primary to-primary/50 rounded-xl blur opacity-50" />
                    <div className="relative p-4 bg-primary rounded-xl">
                      <Sparkles className="h-8 w-8 text-primary-foreground" />
                    </div>
                  </div>
                </div>

                <h2 className="text-2xl md:text-3xl font-bold mb-4 max-w-xl mx-auto">
                  Ready to Transform Your Business?
                </h2>
                <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
                  Join thousands of businesses already using mySmartStore to streamline their operations.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href="/signup">
                    <Button size="lg" className="gap-2">
                      Create Free Account
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                  <Link href="/terms">
                    <Button size="lg" variant="outline">
                      Learn More
                    </Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-primary rounded-lg">
                <Sparkles className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="font-semibold">
                my<span className="text-primary">Smart</span>Store
              </span>
            </div>
            <nav className="flex items-center gap-6">
              <Link href="/terms" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Terms
              </Link>
              <Link href="/terms" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Privacy
              </Link>
              <Link href="/signin" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Sign In
              </Link>
            </nav>
            <p className="text-sm text-muted-foreground">
              © 2026 mySmartStore. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
