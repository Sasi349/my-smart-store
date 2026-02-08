import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles, ScrollText, Shield, Users, Lock, AlertTriangle, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function TermsPage() {
    const sections = [
        {
            icon: ScrollText,
            title: 'Terms of Service',
            content: `By accessing and using mySmartStore, you agree to be bound by these Terms of Service. 
      Our platform provides retail management solutions designed to streamline your business operations. 
      You must be at least 18 years old to use our services. You are responsible for maintaining 
      the confidentiality of your account credentials and for all activities under your account.`,
        },
        {
            icon: Shield,
            title: 'Privacy Policy',
            content: `We are committed to protecting your privacy. We collect information necessary to provide 
      our services, including personal identification information, business data, and usage analytics. 
      Your data is stored securely and never sold to third parties. We use industry-standard encryption 
      to protect sensitive information during transmission and storage.`,
        },
        {
            icon: Users,
            title: 'User Responsibilities',
            content: `Users are expected to use the platform responsibly and ethically. You agree not to 
      misuse the service, attempt unauthorized access, or interfere with other users. Any violations 
      may result in account suspension or termination. You are responsible for all content and 
      activities that occur under your account.`,
        },
        {
            icon: Lock,
            title: 'Data Security',
            content: `We implement robust security measures including encrypted data transmission, 
      secure authentication protocols, and regular security audits. While we strive to protect 
      your data, no method of transmission over the internet is 100% secure. We recommend using 
      strong passwords and enabling two-factor authentication when available.`,
        },
        {
            icon: AlertTriangle,
            title: 'Limitation of Liability',
            content: `mySmartStore is provided "as is" without warranties of any kind. We are not liable 
      for any indirect, incidental, or consequential damages arising from your use of the platform. 
      Our total liability is limited to the amount you paid for the service in the preceding 12 months. 
      Some jurisdictions do not allow certain limitations, so these may not apply to you.`,
        },
        {
            icon: Mail,
            title: 'Contact Information',
            content: `For any questions regarding these terms, please contact us at legal@mysmartstore.com. 
      We aim to respond to all inquiries within 2 business days. For urgent matters, you can reach 
      our support team through the help center in your dashboard. Your feedback helps us improve 
      our services and policies.`,
        },
    ];

    return (
        <div className="min-h-[calc(100vh-4rem)] py-8 px-4">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="text-center mb-12">
                    <div className="inline-flex items-center justify-center mb-4">
                        <div className="relative">
                            <div className="absolute -inset-1 bg-gradient-to-r from-primary/50 via-primary to-primary/50 rounded-xl blur opacity-50" />
                            <div className="relative p-3 bg-primary rounded-xl">
                                <Sparkles className="h-8 w-8 text-primary-foreground" />
                            </div>
                        </div>
                    </div>
                    <h1 className="text-3xl md:text-4xl font-bold mb-2">Terms & Conditions</h1>
                    <p className="text-muted-foreground max-w-xl mx-auto">
                        Please read these terms carefully before using mySmartStore. By using our services,
                        you agree to be bound by these terms.
                    </p>
                    <p className="text-sm text-muted-foreground mt-4">
                        Last updated: February 7, 2026
                    </p>
                </div>

                {/* Terms Sections */}
                <div className="grid gap-6">
                    {sections.map((section, index) => {
                        const Icon = section.icon;
                        return (
                            <Card key={index} className="border-border/50 transition-all hover:shadow-lg hover:border-primary/20">
                                <CardHeader className="pb-2">
                                    <CardTitle className="flex items-center gap-3 text-lg">
                                        <div className="p-2 rounded-lg bg-primary/10">
                                            <Icon className="h-5 w-5 text-primary" />
                                        </div>
                                        {section.title}
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-muted-foreground leading-relaxed">
                                        {section.content}
                                    </p>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>

                {/* Footer Actions */}
                <div className="mt-12 text-center">
                    <p className="text-sm text-muted-foreground mb-4">
                        By creating an account, you acknowledge that you have read and agree to these terms.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 justify-center">
                        <Link href="/signup">
                            <Button className="w-full sm:w-auto">Create Account</Button>
                        </Link>
                        <Link href="/signin">
                            <Button variant="outline" className="w-full sm:w-auto">Sign In</Button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
