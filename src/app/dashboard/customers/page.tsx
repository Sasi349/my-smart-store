'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getCustomers, Customer } from '@/data/customers';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import {
    UserCheck,
    Search,
    Plus,
    MoreHorizontal,
    Phone,
    MapPin,
    ChevronLeft,
    ChevronRight,
    ShoppingBag,
    Calendar,
    ArrowLeft,
} from 'lucide-react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { CustomerForm } from '@/components/customers/CustomerForm';
import { DeleteConfirmationDialog } from '@/components/common/DeleteConfirmationDialog';
import { CustomerDetailsDialog } from '@/components/customers/CustomerDetailsDialog';
import { CustomerFormValues } from '@/lib/validations/customer';
import { toast } from 'sonner';
import { CustomersTableSkeleton } from '@/components/customers/CustomersTableSkeleton';

export default function CustomersPage() {
    const router = useRouter();
    const [searchQuery, setSearchQuery] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [customers, setCustomers] = useState<Customer[]>([]);
    const [totalPages, setTotalPages] = useState(1);
    const [totalItems, setTotalItems] = useState(0);
    const [isLoading, setIsLoading] = useState(true);

    // Dialog States
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
    const [isDetailsOpen, setIsDetailsOpen] = useState(false);
    const [selectedCustomer, setSelectedCustomer] = useState<Customer | undefined>(undefined);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const itemsPerPage = 10;

    useEffect(() => {
        const fetchCustomers = () => {
            setIsLoading(true);
            // Simulate network delay
            setTimeout(() => {
                const result = getCustomers(currentPage, itemsPerPage, searchQuery);
                setCustomers(result.customers);
                setTotalPages(result.totalPages);
                setTotalItems(result.totalItems);
                setIsLoading(false);
            }, 300);
        };

        fetchCustomers();
    }, [currentPage, searchQuery, isSubmitting, isDeleteDialogOpen]); // Refresh on updates

    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchQuery(e.target.value);
        setCurrentPage(1); // Reset to page 1 on search
    };

    const handlePageChange = (newPage: number) => {
        if (newPage >= 1 && newPage <= totalPages) {
            setCurrentPage(newPage);
        }
    };

    const getCustomerTier = (amount: number) => {
        if (amount >= 50000) return { name: 'Platinum', color: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800' };
        if (amount >= 25000) return { name: 'Gold', color: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300 border-amber-200 dark:border-amber-800' };
        if (amount >= 10000) return { name: 'Silver', color: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border-slate-200 dark:border-slate-700' };
        return { name: 'Member', color: 'bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 border-blue-200 dark:border-blue-800' };
    };

    const getInitials = (name: string) => {
        return name
            .split(' ')
            .map((n) => n[0])
            .join('')
            .toUpperCase()
            .substring(0, 2);
    };

    // Actions
    const handleAddCustomer = () => {
        setSelectedCustomer(undefined);
        setIsFormOpen(true);
    };

    const handleEditCustomer = (customer: Customer) => {
        setSelectedCustomer(customer);
        setIsFormOpen(true);
    };

    const handleDeleteClick = (customer: Customer) => {
        setSelectedCustomer(customer);
        setIsDeleteDialogOpen(true);
    };

    const handleViewDetails = (customer: Customer) => {
        setSelectedCustomer(customer);
        setIsDetailsOpen(true);
    };

    const handleFormSubmit = async (data: CustomerFormValues) => {
        setIsSubmitting(true);
        // Simulate API call
        setTimeout(() => {
            console.log('Customer Saved:', data);
            toast.success(selectedCustomer ? 'Customer updated successfully' : 'Customer created successfully');
            setIsSubmitting(false);
            setIsFormOpen(false);
            // Ideally re-fetch or update local state
        }, 1000);
    };

    const handleConfirmDelete = async () => {
        if (!selectedCustomer) return;
        setIsSubmitting(true);
        // Simulate API call
        setTimeout(() => {
            console.log('Customer Deleted:', selectedCustomer.id);
            // In a real app, you'd call an API here. 
            // For now, we'll manually filter out the deleted customer from the current view to simulate deletion
            setCustomers(prev => prev.filter(c => c.id !== selectedCustomer.id));
            setTotalItems(prev => prev - 1);

            toast.success('Customer deleted successfully');
            setIsSubmitting(false);
            setIsDeleteDialogOpen(false);
        }, 1000);
    };

    return (
        <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-b from-background to-muted/20">
            <div className="max-w-6xl mx-auto px-4 py-6 md:py-8">
                {/* Header Section */}
                <div className="flex flex-col gap-4 mb-6">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8"
                                onClick={() => router.push('/dashboard')}
                            >
                                <ArrowLeft className="h-4 w-4" />
                            </Button>
                            <div className="p-2 bg-primary/10 rounded-lg">
                                <UserCheck className="h-6 w-6 text-primary" />
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold tracking-tight">Customers</h1>
                                <p className="text-sm text-muted-foreground hidden sm:block">
                                    Manage your customer base and view purchase history.
                                </p>
                            </div>
                        </div>
                        <Button className="gap-2" onClick={handleAddCustomer}>
                            <Plus className="h-4 w-4" />
                            <span className="hidden sm:inline">Add Customer</span>
                            <span className="sm:hidden">Add</span>
                        </Button>
                    </div>

                    {/* Search and Stats Bar */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-card p-4 rounded-lg border shadow-sm">
                        <div className="relative w-full sm:max-w-md">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input
                                placeholder="Search by name, mobile, or email..."
                                value={searchQuery}
                                onChange={handleSearch}
                                className="pl-9 bg-background"
                            />
                        </div>
                        <div className="flex gap-4 text-sm text-muted-foreground whitespace-nowrap">
                            <div className="flex items-center gap-1.5">
                                <span className="font-semibold text-foreground">{totalItems}</span> Customers
                            </div>
                            <div className="w-px h-4 bg-border hidden sm:block" />
                            <div className="hidden sm:flex items-center gap-1.5">
                                <span className="font-semibold text-foreground">{totalPages}</span> Pages
                            </div>
                        </div>
                    </div>
                </div>

                {/* Content Section */}
                {isLoading ? (
                    <CustomersTableSkeleton />
                ) : customers.length === 0 ? (
                    <div className="text-center py-12 bg-card rounded-lg border border-dashed">
                        <UserCheck className="h-12 w-12 text-muted-foreground/50 mx-auto mb-3" />
                        <h3 className="text-lg font-medium">No customers found</h3>
                        <p className="text-sm text-muted-foreground mt-1">
                            Try adjusting your search criteria or add a new customer.
                        </p>
                    </div>
                ) : (
                    <>
                        {/* Desktop View: Table */}
                        <div className="hidden md:block rounded-lg border bg-card shadow-sm overflow-hidden">
                            <table className="w-full text-sm text-left">
                                <thead className="bg-muted/50 text-muted-foreground font-medium border-b">
                                    <tr>
                                        <th className="px-4 py-3">Customer</th>
                                        <th className="px-4 py-3">Contact Info</th>
                                        <th className="px-4 py-3">Location</th>
                                        <th className="px-4 py-3">Tier</th>
                                        <th className="px-4 py-3 text-right">Purchases</th>
                                        <th className="px-4 py-3 text-right">Last Visit</th>
                                        <th className="px-4 py-3 w-[50px]"></th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y">
                                    {customers.map((customer) => {
                                        const tier = getCustomerTier(customer.totalPurchases);
                                        return (
                                            <tr key={customer.id} className="hover:bg-muted/5 transition-colors">
                                                <td className="px-4 py-3">
                                                    <div className="flex items-center gap-3 cursor-pointer" onClick={() => handleViewDetails(customer)}>
                                                        <Avatar className="h-9 w-9 border">
                                                            <AvatarImage src={customer.avatar} alt={customer.name} />
                                                            <AvatarFallback>{getInitials(customer.name)}</AvatarFallback>
                                                        </Avatar>
                                                        <div>
                                                            <div className="font-medium text-foreground hover:underline decoration-primary/50 underline-offset-4">{customer.name}</div>
                                                            <div className="text-xs text-muted-foreground">{customer.email}</div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <div className="flex flex-col gap-0.5">
                                                        <div className="flex items-center gap-1.5 text-xs">
                                                            <Phone className="h-3 w-3 text-muted-foreground" />
                                                            <span>{customer.mobile}</span>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-4 py-3 max-w-[200px]">
                                                    <div className="flex items-start gap-1.5 text-xs truncate" title={customer.address}>
                                                        <MapPin className="h-3 w-3 text-muted-foreground shrink-0 mt-0.5" />
                                                        <span className="truncate">{customer.address}</span>
                                                    </div>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <Badge variant="outline" className={`font-medium border ${tier.color}`}>
                                                        {tier.name}
                                                    </Badge>
                                                </td>
                                                <td className="px-4 py-3 text-right">
                                                    <div className="font-medium">₹{customer.totalPurchases.toLocaleString('en-IN')}</div>
                                                </td>
                                                <td className="px-4 py-3 text-right text-muted-foreground">
                                                    {new Date(customer.lastPurchaseDate).toLocaleDateString()}
                                                </td>
                                                <td className="px-4 py-3 text-right">
                                                    <DropdownMenu>
                                                        <DropdownMenuTrigger asChild>
                                                            <Button variant="ghost" size="icon" className="h-8 w-8">
                                                                <MoreHorizontal className="h-4 w-4" />
                                                            </Button>
                                                        </DropdownMenuTrigger>
                                                        <DropdownMenuContent align="end">
                                                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                                            <DropdownMenuItem onClick={() => handleViewDetails(customer)}>View Details</DropdownMenuItem>
                                                            <DropdownMenuItem onClick={() => handleEditCustomer(customer)}>Edit Customer</DropdownMenuItem>
                                                            <DropdownMenuSeparator />
                                                            <DropdownMenuItem className="text-destructive" onClick={() => handleDeleteClick(customer)}>Delete</DropdownMenuItem>
                                                        </DropdownMenuContent>
                                                    </DropdownMenu>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>

                        {/* Mobile View: Cards */}
                        <div className="md:hidden space-y-3">
                            {customers.map((customer) => {
                                const tier = getCustomerTier(customer.totalPurchases);
                                return (
                                    <Card key={customer.id} className="overflow-hidden">
                                        <div className="p-4 space-y-4">
                                            <div className="flex items-start justify-between">
                                                <div className="flex items-center gap-3 cursor-pointer" onClick={() => handleViewDetails(customer)}>
                                                    <Avatar className="h-10 w-10 border">
                                                        <AvatarImage src={customer.avatar} alt={customer.name} />
                                                        <AvatarFallback>{getInitials(customer.name)}</AvatarFallback>
                                                    </Avatar>
                                                    <div>
                                                        <h3 className="font-semibold hover:underline decoration-primary/50 underline-offset-4">{customer.name}</h3>
                                                        <div className="text-xs text-muted-foreground flex items-center gap-1.5 mt-0.5">
                                                            <Badge variant="outline" className={`text-[10px] h-4 px-1 ${tier.color} border-0`}>
                                                                {tier.name}
                                                            </Badge>
                                                            <span>•</span>
                                                            <span>ID: #{customer.id}</span>
                                                        </div>
                                                    </div>
                                                </div>
                                                <DropdownMenu>
                                                    <DropdownMenuTrigger asChild>
                                                        <Button variant="ghost" size="icon" className="h-8 w-8 -mr-2">
                                                            <MoreHorizontal className="h-4 w-4" />
                                                        </Button>
                                                    </DropdownMenuTrigger>
                                                    <DropdownMenuContent align="end">
                                                        <DropdownMenuItem onClick={() => handleViewDetails(customer)}>View Details</DropdownMenuItem>
                                                        <DropdownMenuItem onClick={() => handleEditCustomer(customer)}>Edit Customer</DropdownMenuItem>
                                                        <DropdownMenuSeparator />
                                                        <DropdownMenuItem className="text-destructive" onClick={() => handleDeleteClick(customer)}>Delete</DropdownMenuItem>
                                                    </DropdownMenuContent>
                                                </DropdownMenu>
                                            </div>

                                            <div className="grid grid-cols-2 gap-3 text-sm">
                                                <div className="flex flex-col gap-1">
                                                    <span className="text-xs text-muted-foreground flex items-center gap-1.5">
                                                        <Phone className="h-3 w-3" /> Mobile
                                                    </span>
                                                    <span className="font-medium">{customer.mobile}</span>
                                                </div>
                                                <div className="flex flex-col gap-1">
                                                    <span className="text-xs text-muted-foreground flex items-center gap-1.5">
                                                        <ShoppingBag className="h-3 w-3" /> Purchases
                                                    </span>
                                                    <span className="font-medium">₹{customer.totalPurchases.toLocaleString('en-IN')}</span>
                                                </div>
                                                <div className="flex flex-col gap-1 col-span-2">
                                                    <span className="text-xs text-muted-foreground flex items-center gap-1.5">
                                                        <MapPin className="h-3 w-3" /> Address
                                                    </span>
                                                    <span className="truncate">{customer.address}</span>
                                                </div>
                                                <div className="flex flex-col gap-1 col-span-2 border-t pt-2 mt-1">
                                                    <span className="text-xs text-muted-foreground flex items-center gap-1.5">
                                                        <Calendar className="h-3 w-3" /> Last Visit
                                                    </span>
                                                    <span className="font-medium">
                                                        {new Date(customer.lastPurchaseDate).toLocaleDateString(undefined, {
                                                            weekday: 'long',
                                                            year: 'numeric',
                                                            month: 'long',
                                                            day: 'numeric',
                                                        })}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </Card>
                                );
                            })}
                        </div>

                        {/* Pagination */}
                        <div className="flex items-center justify-between border-t pt-4 mt-4">
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handlePageChange(currentPage - 1)}
                                disabled={currentPage === 1}
                                className="h-8 w-24 gap-1"
                            >
                                <ChevronLeft className="h-4 w-4" /> Previous
                            </Button>
                            <span className="text-sm font-medium">
                                Page {currentPage} of {totalPages}
                            </span>
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handlePageChange(currentPage + 1)}
                                disabled={currentPage === totalPages}
                                className="h-8 w-24 gap-1"
                            >
                                Next <ChevronRight className="h-4 w-4" />
                            </Button>
                        </div>

                        {/* Dialogs */}
                        <CustomerForm
                            open={isFormOpen}
                            onOpenChange={setIsFormOpen}
                            customer={selectedCustomer}
                            onSubmit={handleFormSubmit}
                            isLoading={isSubmitting}
                        />

                        <DeleteConfirmationDialog
                            open={isDeleteDialogOpen}
                            onOpenChange={setIsDeleteDialogOpen}
                            title="Delete Customer"
                            description={`Are you sure you want to delete ${selectedCustomer?.name}? This action cannot be undone.`}
                            onConfirm={handleConfirmDelete}
                            isLoading={isSubmitting}
                        />

                        <CustomerDetailsDialog
                            open={isDetailsOpen}
                            onOpenChange={setIsDetailsOpen}
                            customer={selectedCustomer || null}
                        />
                    </>
                )}
            </div>
        </div>
    );
}
