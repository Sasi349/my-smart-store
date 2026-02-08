'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/auth-store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import {
    ArrowLeft,
    User,
    Mail,
    Phone,
    MapPin,
    Briefcase,
    Building2,
    CreditCard,
    FileCheck,
    Loader2,
} from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { profileSchema, ProfileFormValues } from '@/lib/validations/profile';
import { toast } from 'sonner';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';

export default function ProfilePage() {
    const router = useRouter();
    const { user, updateProfile } = useAuthStore();
    const [isLoading, setIsLoading] = useState(false);

    const form = useForm<ProfileFormValues>({
        resolver: zodResolver(profileSchema),
        defaultValues: {
            name: '',
            email: '',
            mobile: '',
            address: '',
            companyName: '',
            gstin: '',
            pan: '',
            accountNumber: '',
            accountName: '',
        },
    });

    // Populate form with user data on load
    useEffect(() => {
        if (user) {
            form.reset({
                name: user.name || '',
                email: user.email || '',
                mobile: user.mobile || '',
                address: user.address || '',
                companyName: user.companyName || '',
                gstin: user.gstin || '',
                pan: user.pan || '',
                accountNumber: user.accountNumber || '',
                accountName: user.accountName || '',
            });
        }
    }, [user, form]);

    const onSubmit = (data: ProfileFormValues) => {
        setIsLoading(true);
        // Simulate API call
        setTimeout(() => {
            updateProfile(data);
            toast.success('Profile updated successfully');
            setIsLoading(false);
        }, 1000);
    };

    const getInitials = (name: string) => {
        return name
            .split(' ')
            .map((n) => n[0])
            .join('')
            .toUpperCase()
            .substring(0, 2);
    };

    if (!user) {
        return (
            <div className="flex items-center justify-center min-h-[calc(100vh-4rem)]">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        );
    }

    return (
        <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-b from-background to-muted/20">
            <div className="max-w-4xl mx-auto px-4 py-6 md:py-8">
                {/* Header Section */}
                <div className="flex flex-col gap-4 mb-8">
                    <div className="flex items-center gap-2">
                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-muted-foreground"
                            onClick={() => router.push('/dashboard')}
                        >
                            <ArrowLeft className="h-4 w-4" />
                        </Button>
                        <h1 className="text-2xl font-bold tracking-tight">My Profile</h1>
                    </div>
                    <p className="text-muted-foreground ml-10">
                        Manage your account settings and business information.
                    </p>
                </div>

                <div className="grid gap-6 md:grid-cols-[1fr_2fr]">
                    {/* Left Column: Avatar & Summary */}
                    <div className="space-y-6">
                        <Card className="overflow-hidden border-none shadow-md bg-gradient-to-br from-background to-muted/30">
                            <CardContent className="pt-6 flex flex-col items-center text-center">
                                <div className="relative group cursor-pointer mb-4">
                                    <Avatar className="h-32 w-32 border-4 border-background shadow-xl">
                                        <AvatarImage src={user.avatar} alt={user.name} />
                                        <AvatarFallback className="text-3xl bg-primary/10 text-primary">
                                            {getInitials(user.name)}
                                        </AvatarFallback>
                                    </Avatar>
                                    <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                        <span className="text-white text-xs font-medium">Change</span>
                                    </div>
                                </div>

                                <h2 className="text-xl font-bold">{user.name}</h2>
                                <p className="text-sm text-muted-foreground mb-3">{user.email}</p>
                                <Badge variant="secondary" className="capitalize px-3 py-1">
                                    {user.role}
                                </Badge>
                            </CardContent>
                        </Card>

                        <div className="hidden md:block">
                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-base">Profile Completeness</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    {/* Simple progress bar simulation */}
                                    <div className="w-full bg-secondary h-2 rounded-full mb-2">
                                        <div className="bg-primary h-2 rounded-full w-[85%]"></div>
                                    </div>
                                    <p className="text-xs text-muted-foreground text-right">85% Complete</p>
                                </CardContent>
                            </Card>
                        </div>
                    </div>

                    {/* Right Column: Profile Form */}
                    <div className="space-y-6">
                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                                {/* Personal Information */}
                                <Card>
                                    <CardHeader>
                                        <CardTitle className="flex items-center gap-2 text-lg">
                                            <User className="h-5 w-5 text-primary" />
                                            Personal Information
                                        </CardTitle>
                                        <CardDescription>
                                            Basic details for your account profile.
                                        </CardDescription>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <div className="grid gap-4 sm:grid-cols-2">
                                            <FormField
                                                control={form.control}
                                                name="name"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>Full Name <span className="text-destructive">*</span></FormLabel>
                                                        <FormControl>
                                                            <div className="relative">
                                                                <User className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                                                                <Input placeholder="John Doe" className="pl-9" {...field} />
                                                            </div>
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                            <FormField
                                                control={form.control}
                                                name="email"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>Email Address <span className="text-destructive">*</span></FormLabel>
                                                        <FormControl>
                                                            <div className="relative">
                                                                <Mail className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                                                                <Input placeholder="john@example.com" className="pl-9" {...field} />
                                                            </div>
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                        </div>
                                        <div className="grid gap-4 sm:grid-cols-2">
                                            <FormField
                                                control={form.control}
                                                name="mobile"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>Mobile Number <span className="text-destructive">*</span></FormLabel>
                                                        <FormControl>
                                                            <div className="relative">
                                                                <Phone className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                                                                <Input placeholder="+91 9876543210" className="pl-9" {...field} />
                                                            </div>
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                        </div>
                                        <FormField
                                            control={form.control}
                                            name="address"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Address <span className="text-destructive">*</span></FormLabel>
                                                    <FormControl>
                                                        <div className="relative">
                                                            <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                                            <Textarea
                                                                placeholder="Enter your full address"
                                                                className="min-h-[80px] pl-9 resize-none"
                                                                {...field}
                                                            />
                                                        </div>
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    </CardContent>
                                </Card>

                                {/* Business Information */}
                                <Card>
                                    <CardHeader>
                                        <CardTitle className="flex items-center gap-2 text-lg">
                                            <Briefcase className="h-5 w-5 text-primary" />
                                            Business Details
                                        </CardTitle>
                                        <CardDescription>
                                            Information about your business or company.
                                        </CardDescription>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <FormField
                                            control={form.control}
                                            name="companyName"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Company / Business Name</FormLabel>
                                                    <FormControl>
                                                        <div className="relative">
                                                            <Building2 className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                                                            <Input placeholder="Acme Inc." className="pl-9" {...field} />
                                                        </div>
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                        <div className="grid gap-4 sm:grid-cols-2">
                                            <FormField
                                                control={form.control}
                                                name="gstin"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>GSTIN / GSTN</FormLabel>
                                                        <FormControl>
                                                            <div className="relative">
                                                                <FileCheck className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                                                                <Input placeholder="22AAAAA0000A1Z5" className="pl-9" {...field} />
                                                            </div>
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                            <FormField
                                                control={form.control}
                                                name="pan"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>PAN Number</FormLabel>
                                                        <FormControl>
                                                            <div className="relative">
                                                                <CreditCard className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                                                                <Input placeholder="ABCDE1234F" className="pl-9" {...field} />
                                                            </div>
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                        </div>
                                    </CardContent>
                                </Card>

                                {/* Financial Details */}
                                <Card>
                                    <CardHeader>
                                        <CardTitle className="flex items-center gap-2 text-lg">
                                            <CreditCard className="h-5 w-5 text-primary" />
                                            Financial Details
                                        </CardTitle>
                                        <CardDescription>
                                            Bank account details for billing and transactions.
                                        </CardDescription>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <div className="grid gap-4 sm:grid-cols-2">
                                            <FormField
                                                control={form.control}
                                                name="accountName"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>Account Name</FormLabel>
                                                        <FormControl>
                                                            <Input placeholder="Account Holder Name" {...field} />
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                            <FormField
                                                control={form.control}
                                                name="accountNumber"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>Account Number</FormLabel>
                                                        <FormControl>
                                                            <Input placeholder="Run Number / Account Number" type="password" {...field} />
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                        </div>
                                    </CardContent>
                                </Card>

                                <div className="flex justify-end gap-4">
                                    <Button variant="outline" type="button" onClick={() => router.push('/dashboard')}>
                                        Cancel
                                    </Button>
                                    <Button type="submit" disabled={isLoading} className="min-w-[120px]">
                                        {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                        Save Changes
                                    </Button>
                                </div>
                            </form>
                        </Form>
                    </div>
                </div>
            </div>
        </div>
    );
}
