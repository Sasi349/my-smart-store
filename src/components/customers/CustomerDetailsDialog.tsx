"use client";

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Customer } from "@/data/customers";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Phone, Mail, MapPin } from "lucide-react";

interface CustomerDetailsDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    customer: Customer | null;
}

export function CustomerDetailsDialog({
    open,
    onOpenChange,
    customer,
}: CustomerDetailsDialogProps) {
    if (!customer) return null;

    const getInitials = (name: string) => {
        return name
            .split(" ")
            .map((n) => n[0])
            .join("")
            .toUpperCase()
            .substring(0, 2);
    };

    const getCustomerTier = (amount: number) => {
        if (amount >= 50000) return { name: "Platinum", color: "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800" };
        if (amount >= 25000) return { name: "Gold", color: "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300 border-amber-200 dark:border-amber-800" };
        if (amount >= 10000) return { name: "Silver", color: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border-slate-200 dark:border-slate-700" };
        return { name: "Member", color: "bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 border-blue-200 dark:border-blue-800" };
    };

    const tier = getCustomerTier(customer.totalPurchases);

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-md p-0 overflow-hidden">
                <DialogHeader className="p-6 pb-0">
                    <DialogTitle className="sr-only">Customer Details</DialogTitle>
                </DialogHeader>
                <div className="relative">
                    {/* Header Banner - could be a color gradient based on tier */}
                    <div className={`h-24 w-full ${tier.color.split(' ')[0]} opacity-20 absolute top-0 left-0 z-0`}></div>

                    <div className="relative z-10 px-6 pb-6">
                        <div className="flex flex-col items-center">
                            <Avatar className="h-24 w-24 border-4 border-background shadow-lg mb-4">
                                <AvatarImage src={customer.avatar} alt={customer.name} />
                                <AvatarFallback className="text-2xl bg-muted">{getInitials(customer.name)}</AvatarFallback>
                            </Avatar>
                            <h3 className="text-2xl font-bold text-center">{customer.name}</h3>
                            <Badge variant="secondary" className={`mt-2 ${tier.color} border shadow-sm`}>
                                {tier.name} Member
                            </Badge>
                        </div>

                        <div className="grid grid-cols-2 gap-4 mt-8">
                            <div className="bg-muted/50 p-4 rounded-xl border flex flex-col items-center justify-center text-center gap-1">
                                <span className="text-muted-foreground text-xs uppercase font-semibold tracking-wider">Total Spent</span>
                                <span className="text-xl font-bold tracking-tight">₹{customer.totalPurchases.toLocaleString('en-IN')}</span>
                            </div>
                            <div className="bg-muted/50 p-4 rounded-xl border flex flex-col items-center justify-center text-center gap-1">
                                <span className="text-muted-foreground text-xs uppercase font-semibold tracking-wider">Last Visit</span>
                                <span className="text-xl font-bold tracking-tight">
                                    {new Date(customer.lastPurchaseDate).toLocaleDateString(undefined, { day: '2-digit', month: 'short' })}
                                </span>
                            </div>
                        </div>

                        <div className="space-y-4 mt-8">
                            <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wider pl-1">Contact Information</h4>
                            <div className="space-y-3">
                                <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors">
                                    <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                                        <Phone className="h-4 w-4" />
                                    </div>
                                    <div className="flex flex-col min-w-0">
                                        <span className="text-sm font-medium truncate">{customer.mobile}</span>
                                        <span className="text-xs text-muted-foreground">Mobile</span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors">
                                    <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                                        <Mail className="h-4 w-4" />
                                    </div>
                                    <div className="flex flex-col min-w-0">
                                        <span className="text-sm font-medium truncate">{customer.email}</span>
                                        <span className="text-xs text-muted-foreground">Email</span>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors">
                                    <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0 mt-0.5">
                                        <MapPin className="h-4 w-4" />
                                    </div>
                                    <div className="flex flex-col min-w-0">
                                        <span className="text-sm font-medium leading-snug">{customer.address}</span>
                                        <span className="text-xs text-muted-foreground mt-0.5">Billing Address</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
