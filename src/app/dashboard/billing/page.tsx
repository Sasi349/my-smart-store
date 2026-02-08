'use client';

import { useState, useMemo } from 'react';
import { useAuthStore } from '@/store/auth-store';
import { customers, Customer } from '@/data/customers';
import { products, Product } from '@/data/products';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from "@/components/ui/command";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import {
    Dialog,
    DialogContent,
    DialogTitle,
    DialogTrigger,
    DialogHeader,
    DialogDescription,
    DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
    Check,
    ChevronsUpDown,
    Trash2,
    Printer,
    FileText,
    Search,
    User as UserIcon,
    ShoppingCart,
    CreditCard,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { toast } from 'sonner';

// Types
interface InvoiceItem {
    product: Product;
    quantity: number;
}

export default function BillingPage() {
    const { user } = useAuthStore();


    // State
    const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
    const [items, setItems] = useState<InvoiceItem[]>([]);
    const [openCustomerSearch, setOpenCustomerSearch] = useState(false);
    const [openProductSearch, setOpenProductSearch] = useState(false);
    const [invoiceDate] = useState<Date>(new Date());
    const [invoiceNumber] = useState(() => `INV-${format(new Date(), "yyyyMMdd")}-${Math.floor(Math.random() * 1000)}`);
    const [isPreviewOpen, setIsPreviewOpen] = useState(false);
    const [isClearDialogOpen, setIsClearDialogOpen] = useState(false);
    const [isNewCustomerDialogOpen, setIsNewCustomerDialogOpen] = useState(false);
    const [newCustomerForm, setNewCustomerForm] = useState({
        name: '',
        email: '',
        mobile: '',
        address: '',
    });

    // Derived State
    const subtotal = useMemo(() => {
        return items.reduce((acc, item) => {
            const price = item.product.offerPrice || item.product.price;
            return acc + (price * item.quantity);
        }, 0);
    }, [items]);

    const taxRate = 0.18; // 18% GST default
    const taxAmount = subtotal * taxRate;
    const totalAmount = subtotal + taxAmount;

    // Handlers
    const handleAddProduct = (product: Product) => {
        if (product.stock <= 0) {
            toast.error(`${product.name} is out of stock!`);
            return;
        }

        setItems(prev => {
            const existing = prev.find(item => item.product.id === product.id);
            if (existing) {
                if (existing.quantity >= product.stock) {
                    toast.warning(`Cannot add more. Stock limit: ${product.stock}`);
                    return prev;
                }
                return prev.map(item =>
                    item.product.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }
            return [...prev, { product, quantity: 1 }];
        });
        setOpenProductSearch(false);
        toast.success(`${product.name} added`);
    };

    const handleRemoveItem = (productId: string) => {
        setItems(prev => prev.filter(item => item.product.id !== productId));
    };

    const handleUpdateQuantity = (productId: string, quantity: number) => {
        if (quantity < 1) return;

        const item = items.find(i => i.product.id === productId);
        if (!item) return;

        if (quantity > item.product.stock) {
            toast.warning(`Cannot add more. Stock limit: ${item.product.stock}`);
            return;
        }

        setItems(prev => prev.map(item =>
            item.product.id === productId
                ? { ...item, quantity }
                : item
        ));
    };

    const handleClearInvoice = () => {
        setIsClearDialogOpen(true);
    };

    const confirmClearInvoice = () => {
        setItems([]);
        setSelectedCustomer(null);
        setIsClearDialogOpen(false);
        toast.info("Invoice cleared");
    };

    const handleSaveAndUseCustomer = () => {
        if (!newCustomerForm.name.trim()) {
            toast.error("Customer name is required");
            return;
        }

        if (!newCustomerForm.mobile.trim()) {
            toast.error("Mobile number is required for saving customer");
            return;
        }

        // Create new customer object (only include fields that have values)
        const newCustomer: Customer = {
            id: `temp-${Date.now()}`,
            name: newCustomerForm.name,
            email: newCustomerForm.email || '',
            mobile: newCustomerForm.mobile,
            address: newCustomerForm.address || '',
            lastPurchaseDate: format(new Date(), 'yyyy-MM-dd'),
            totalPurchases: 0,
        };

        // Add to customers list for future use
        customers.push(newCustomer);

        // Set as selected customer
        setSelectedCustomer(newCustomer);

        // Close dialog and reset form
        setIsNewCustomerDialogOpen(false);
        setNewCustomerForm({ name: '', email: '', mobile: '', address: '' });
        setOpenCustomerSearch(false);

        toast.success(`${newCustomer.name} saved and selected`);
    };

    const handleUseOnceCustomer = () => {
        if (!newCustomerForm.name.trim()) {
            toast.error("Customer name is required");
            return;
        }

        // Create temporary customer object (only include fields that have values)
        const tempCustomer: Customer = {
            id: `temp-${Date.now()}`,
            name: newCustomerForm.name,
            email: newCustomerForm.email || '',
            mobile: newCustomerForm.mobile || '',
            address: newCustomerForm.address || '',
            lastPurchaseDate: format(new Date(), 'yyyy-MM-dd'),
            totalPurchases: 0,
        };

        // Set as selected customer (without saving to list)
        setSelectedCustomer(tempCustomer);

        // Close dialog and reset form
        setIsNewCustomerDialogOpen(false);
        setNewCustomerForm({ name: '', email: '', mobile: '', address: '' });
        setOpenCustomerSearch(false);

        toast.info(`Using ${tempCustomer.name} for this invoice only`);
    };

    const handlePrint = () => {
        // Use browser's native print functionality
        // Users can choose "Save as PDF" in the print dialog
        window.print();
    };

    return (
        <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-b from-background to-muted/20 p-4 md:p-6 space-y-6">

            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">New Invoice</h1>
                    <p className="text-muted-foreground">Create and manage customer invoices</p>
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="outline" onClick={handleClearInvoice} disabled={items.length === 0 && !selectedCustomer}>
                        Clear
                    </Button>
                    <Dialog open={isPreviewOpen} onOpenChange={setIsPreviewOpen}>
                        <DialogTrigger asChild>
                            <Button disabled={items.length === 0 || !selectedCustomer}>
                                <FileText className="mr-2 h-4 w-4" />
                                Preview Invoice
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto p-0 gap-0">
                            <div className="sticky top-0 z-10 flex items-center justify-between border-b bg-background px-6 py-4">
                                <DialogTitle>Invoice Preview</DialogTitle>
                                <div className="flex gap-2">
                                    <Button variant="outline" size="sm" onClick={() => setIsPreviewOpen(false)}>Close</Button>
                                    <Button size="sm" onClick={handlePrint} className="gap-2">
                                        <Printer className="h-4 w-4" /> Print
                                    </Button>
                                </div>
                            </div>

                            <div className="p-0 md:p-8 bg-zinc-100/50 text-slate-900 flex justify-center">
                                {/* Responsive Container */}
                                <div id="printable-invoice" className="w-full max-w-[600px] bg-white shadow-none md:shadow-xl print:shadow-none relative border-x border-b md:border border-slate-200 flex flex-col">

                                    {/* Top decorative bar */}
                                    <div className="h-2 md:h-3 w-full bg-slate-900 shrink-0"></div>

                                    <div className="p-6 md:p-12 flex flex-col gap-6 md:gap-8">

                                        {/* 1. Company Details - Centered */}
                                        <div className="flex flex-col items-center text-center gap-3 md:gap-4 border-b border-slate-100 pb-6 md:pb-8">
                                            <div className="h-12 w-12 md:h-16 md:w-16 bg-slate-900 text-white rounded-lg flex items-center justify-center">
                                                <ShoppingCart className="h-6 w-6 md:h-8 md:w-8" />
                                            </div>
                                            <div className="space-y-1 md:space-y-2">
                                                <h1 className="text-lg md:text-2xl font-bold tracking-tight text-slate-900">{user?.companyName || "Smart Retail Store"}</h1>
                                                <div className="text-[10px] md:text-xs text-slate-500 uppercase tracking-wide leading-relaxed">
                                                    <p>{user?.address || "Store Address"}</p>
                                                    <div className="flex justify-center flex-wrap gap-x-2 gap-y-0.5 mt-1">
                                                        <span>{user?.mobile}</span>
                                                        <span className="hidden sm:inline text-slate-300">|</span>
                                                        <span className="break-words">{user?.email}</span>
                                                    </div>
                                                    {user?.gstin && <p className="mt-1 font-mono text-slate-400">GSTIN: {user.gstin}</p>}
                                                </div>
                                            </div>
                                        </div>

                                        {/* 2. Invoice Details */}
                                        <div className="flex flex-col gap-2 md:gap-3 bg-slate-50 p-4 md:p-5 rounded-lg border border-slate-100">
                                            <div className="flex justify-between items-center">
                                                <span className="text-[10px] md:text-xs font-bold text-slate-400 uppercase tracking-widest">Invoice No</span>
                                                <span className="text-sm md:text-lg font-bold text-slate-900">#{invoiceNumber}</span>
                                            </div>
                                            <div className="h-px bg-slate-200" />
                                            <div className="flex justify-between items-center">
                                                <span className="text-[10px] md:text-xs font-bold text-slate-400 uppercase tracking-widest">Purchase Date</span>
                                                <span className="text-xs md:text-base font-medium text-slate-900">{format(invoiceDate, "dd MMM yyyy, hh:mm a")} IST</span>
                                            </div>
                                        </div>

                                        {/* 3. Bill To */}
                                        <div className="text-left">
                                            <span className="text-[10px] md:text-xs font-bold text-slate-400 uppercase tracking-widest block mb-2 md:mb-3">Bill To</span>
                                            <h3 className="text-base md:text-lg font-bold text-slate-900 mb-1">{selectedCustomer?.name}</h3>
                                            <div className="text-[10px] md:text-sm text-slate-500 space-y-0.5">
                                                {selectedCustomer?.address && <p>{selectedCustomer.address}</p>}
                                                {(selectedCustomer?.mobile || selectedCustomer?.email) && (
                                                    <p>
                                                        {selectedCustomer?.mobile}
                                                        {selectedCustomer?.mobile && selectedCustomer?.email && ' • '}
                                                        {selectedCustomer?.email}
                                                    </p>
                                                )}
                                            </div>
                                        </div>

                                        {/* 4. Particulars (Items Table) */}
                                        <div>
                                            <table className="w-full text-[10px] md:text-sm">
                                                <thead>
                                                    <tr className="border-b-2 border-slate-900 text-slate-900">
                                                        <th className="py-2 md:py-3 text-left font-bold uppercase text-[8px] md:text-xs w-[40%]">Item</th>
                                                        <th className="py-2 md:py-3 text-right font-bold uppercase text-[8px] md:text-xs">Price</th>
                                                        <th className="py-2 md:py-3 text-center font-bold uppercase text-[8px] md:text-xs">Qty</th>
                                                        <th className="py-2 md:py-3 text-right font-bold uppercase text-[8px] md:text-xs">Amount</th>
                                                    </tr>
                                                </thead>
                                                <tbody className="divide-y divide-slate-100">
                                                    {items.map((item, index) => (
                                                        <tr key={index}>
                                                            <td className="py-3 md:py-4 font-medium text-slate-900 align-top">{item.product.name}</td>
                                                            <td className="py-3 md:py-4 text-right text-slate-500 tabular-nums align-top">₹{(item.product.offerPrice || item.product.price).toLocaleString()}</td>
                                                            <td className="py-3 md:py-4 text-center text-slate-500 tabular-nums align-top">{item.quantity}</td>
                                                            <td className="py-3 md:py-4 text-right text-slate-900 font-bold tabular-nums align-top">₹{((item.product.offerPrice || item.product.price) * item.quantity).toLocaleString()}</td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>

                                        {/* 5. Totals */}
                                        <div className="flex flex-col gap-2 md:gap-3 pt-4 border-t border-dashed border-slate-300">
                                            <div className="space-y-2 w-full">
                                                <div className="flex justify-between text-[10px] md:text-sm text-slate-500">
                                                    <span>Subtotal</span>
                                                    <span className="font-semibold tabular-nums text-slate-900">₹{subtotal.toLocaleString()}</span>
                                                </div>
                                                <div className="flex justify-between text-[10px] md:text-sm text-slate-500">
                                                    <span>Tax (18%)</span>
                                                    <span className="font-semibold tabular-nums text-slate-900">₹{taxAmount.toLocaleString()}</span>
                                                </div>
                                            </div>
                                            <div className="h-px bg-slate-900 w-full my-1" />
                                            <div className="flex justify-between items-center w-full bg-slate-900 text-white p-4 md:p-5 rounded-lg">
                                                <span className="text-xs md:text-sm font-bold uppercase tracking-wider">Total</span>
                                                <span className="text-xl md:text-3xl font-black tracking-tight tabular-nums">₹{totalAmount.toLocaleString()}</span>
                                            </div>
                                        </div>

                                        {/* 6. Bank Details */}
                                        <div className="pt-6 md:pt-8 border-t border-slate-100">
                                            <h4 className="text-[10px] md:text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 md:mb-4">Payment Details</h4>
                                            <div className="bg-slate-50 rounded-lg p-4 md:p-5 border border-slate-100 grid grid-cols-2 gap-4">
                                                <div className="space-y-1">
                                                    <p className="text-[10px] md:text-xs text-slate-500 uppercase tracking-wide">Bank</p>
                                                    <p className="text-xs md:text-sm font-bold text-slate-900">HDFC Bank</p>
                                                </div>
                                                <div className="space-y-1">
                                                    <p className="text-[10px] md:text-xs text-slate-500 uppercase tracking-wide">Account</p>
                                                    <p className="text-xs md:text-sm font-bold text-slate-900 break-words">{user?.companyName || "Smart Retail Store"}</p>
                                                </div>
                                                <div className="space-y-1">
                                                    <p className="text-[10px] md:text-xs text-slate-500 uppercase tracking-wide">Acct No</p>
                                                    <p className="text-xs md:text-sm font-mono font-bold text-slate-900">987654321098</p>
                                                </div>
                                                <div className="space-y-1">
                                                    <p className="text-[10px] md:text-xs text-slate-500 uppercase tracking-wide">IFSC</p>
                                                    <p className="text-xs md:text-sm font-mono font-bold text-slate-900">HDFC0001234</p>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Thank you note */}
                                        <div className="text-center pt-8 md:pt-12 pb-4">
                                            <p className="font-serif italic text-slate-400 text-xs md:text-sm">Thank you for your business!</p>
                                        </div>

                                    </div>
                                </div>
                            </div>
                        </DialogContent>
                    </Dialog>

                    <AlertDialog open={isClearDialogOpen} onOpenChange={setIsClearDialogOpen}>
                        <AlertDialogContent>
                            <AlertDialogHeader>
                                <AlertDialogTitle>Clear Invoice?</AlertDialogTitle>
                                <AlertDialogDescription>
                                    This will remove all items and the selected customer from the current invoice. This action cannot be undone.
                                </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction onClick={confirmClearInvoice} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                                    Clear Invoice
                                </AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>

                    {/* New Customer Dialog */}
                    <Dialog open={isNewCustomerDialogOpen} onOpenChange={setIsNewCustomerDialogOpen}>
                        <DialogContent className="sm:max-w-[500px]">
                            <DialogHeader>
                                <DialogTitle>Add New Customer</DialogTitle>
                                <DialogDescription>
                                    Enter customer details. Only name is required. You can save for future use or use once for this invoice only.
                                </DialogDescription>
                            </DialogHeader>

                            <div className="grid gap-4 py-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="name" className="flex items-center gap-1">
                                        Name <span className="text-destructive">*</span>
                                    </Label>
                                    <Input
                                        id="name"
                                        placeholder="Enter customer name"
                                        value={newCustomerForm.name}
                                        onChange={(e) => setNewCustomerForm({ ...newCustomerForm, name: e.target.value })}
                                        className="col-span-3"
                                    />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="mobile" className="flex items-center gap-1">
                                        Mobile
                                        <span className="text-xs text-muted-foreground">(Required for Save & Use)</span>
                                    </Label>
                                    <Input
                                        id="mobile"
                                        placeholder="+91 XXXXX XXXXX"
                                        value={newCustomerForm.mobile}
                                        onChange={(e) => setNewCustomerForm({ ...newCustomerForm, mobile: e.target.value })}
                                        className="col-span-3"
                                    />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="email">Email <span className="text-xs text-muted-foreground">(Optional)</span></Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder="customer@example.com"
                                        value={newCustomerForm.email}
                                        onChange={(e) => setNewCustomerForm({ ...newCustomerForm, email: e.target.value })}
                                        className="col-span-3"
                                    />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="address">Address <span className="text-xs text-muted-foreground">(Optional)</span></Label>
                                    <Input
                                        id="address"
                                        placeholder="Enter customer address"
                                        value={newCustomerForm.address}
                                        onChange={(e) => setNewCustomerForm({ ...newCustomerForm, address: e.target.value })}
                                        className="col-span-3"
                                    />
                                </div>
                            </div>

                            <DialogFooter className="flex-col sm:flex-row gap-2">
                                <Button
                                    variant="outline"
                                    onClick={handleUseOnceCustomer}
                                    className="w-full sm:w-auto"
                                >
                                    Use Once
                                </Button>
                                <Button
                                    onClick={handleSaveAndUseCustomer}
                                    className="w-full sm:w-auto"
                                >
                                    <UserIcon className="mr-2 h-4 w-4" />
                                    Save & Use
                                </Button>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Left Column: Customer & Product Selection */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Customer Selection Card */}
                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle className="text-lg flex items-center gap-2">
                                <UserIcon className="h-5 w-5 text-primary" />
                                Customer Details
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex flex-col gap-4">
                                <Popover open={openCustomerSearch} onOpenChange={setOpenCustomerSearch}>
                                    <PopoverTrigger asChild>
                                        <Button
                                            variant="outline"
                                            role="combobox"
                                            aria-expanded={openCustomerSearch}
                                            className="w-full justify-between"
                                        >
                                            {selectedCustomer
                                                ? selectedCustomer.name
                                                : "Select customer..."}
                                            <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                                        </Button>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0" align="start">
                                        <Command>
                                            <CommandInput placeholder="Search customer..." />
                                            <CommandList>
                                                <CommandEmpty>No customer found.</CommandEmpty>
                                                <CommandGroup>
                                                    {customers.map((customer) => (
                                                        <CommandItem
                                                            key={customer.id}
                                                            value={customer.name}
                                                            onSelect={() => {
                                                                setSelectedCustomer(customer);
                                                                setOpenCustomerSearch(false);
                                                            }}
                                                        >
                                                            <Check
                                                                className={cn(
                                                                    "mr-2 h-4 w-4",
                                                                    selectedCustomer?.id === customer.id ? "opacity-100" : "opacity-0"
                                                                )}
                                                            />
                                                            <div className="flex flex-col">
                                                                <span>{customer.name}</span>
                                                                <span className="text-xs text-muted-foreground">{customer.mobile}</span>
                                                            </div>
                                                        </CommandItem>
                                                    ))}
                                                </CommandGroup>
                                                <Separator className="my-1" />
                                                <CommandGroup>
                                                    <CommandItem
                                                        onSelect={() => {
                                                            setOpenCustomerSearch(false);
                                                            setIsNewCustomerDialogOpen(true);
                                                        }}
                                                        className="justify-center text-primary font-medium cursor-pointer"
                                                    >
                                                        <UserIcon className="mr-2 h-4 w-4" />
                                                        Add New Customer
                                                    </CommandItem>
                                                </CommandGroup>
                                            </CommandList>
                                        </Command>
                                    </PopoverContent>
                                </Popover>

                                {selectedCustomer && (selectedCustomer.mobile || selectedCustomer.email || selectedCustomer.address) && (
                                    <div className="bg-muted/40 p-4 rounded-lg border text-sm space-y-1 animate-in fade-in-50 mt-2">
                                        {selectedCustomer.mobile && (
                                            <div className="flex justify-between">
                                                <span className="font-semibold text-muted-foreground">Mobile:</span>
                                                <span>{selectedCustomer.mobile}</span>
                                            </div>
                                        )}
                                        {selectedCustomer.email && (
                                            <div className="flex justify-between">
                                                <span className="font-semibold text-muted-foreground">Email:</span>
                                                <span>{selectedCustomer.email}</span>
                                            </div>
                                        )}
                                        {selectedCustomer.address && (
                                            <div className="flex justify-between items-start">
                                                <span className="font-semibold text-muted-foreground whitespace-nowrap mr-4">Address:</span>
                                                <span className="text-right">{selectedCustomer.address}</span>
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Product Selection Card */}
                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle className="text-lg flex items-center gap-2">
                                <ShoppingCart className="h-5 w-5 text-primary" />
                                Add Products
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <Popover open={openProductSearch} onOpenChange={setOpenProductSearch}>
                                <PopoverTrigger asChild>
                                    <Button
                                        variant="outline"
                                        role="combobox"
                                        aria-expanded={openProductSearch}
                                        className="w-full justify-between h-12"
                                    >
                                        <div className="flex items-center gap-2 text-muted-foreground">
                                            <Search className="h-4 w-4" />
                                            <span>Search to add products...</span>
                                        </div>
                                        <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                                    </Button>
                                </PopoverTrigger>
                                <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0" align="start">
                                    <Command>
                                        <CommandInput placeholder="Search products by name..." />
                                        <CommandList>
                                            <CommandEmpty>No product found.</CommandEmpty>
                                            <CommandGroup heading="Suggestions">
                                                {products.slice(0, 10).map((product) => (
                                                    <CommandItem
                                                        key={product.id}
                                                        value={product.name}
                                                        onSelect={() => handleAddProduct(product)}
                                                        disabled={product.stock <= 0}
                                                        className={cn(product.stock <= 0 && "opacity-50")}
                                                    >
                                                        <div className="flex items-center justify-between w-full">
                                                            <div className="flex flex-col">
                                                                <span>{product.name}</span>
                                                                <span className="text-xs text-muted-foreground">Stock: {product.stock}</span>
                                                            </div>
                                                            <span className="font-medium">₹{product.offerPrice || product.price}</span>
                                                        </div>
                                                    </CommandItem>
                                                ))}
                                            </CommandGroup>
                                        </CommandList>
                                    </Command>
                                </PopoverContent>
                            </Popover>
                        </CardContent>
                    </Card>

                    {/* Items List (Desktop Table) */}
                    <div className="hidden md:block rounded-md border bg-card">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-[40%]">Product</TableHead>
                                    <TableHead className="text-right">Price</TableHead>
                                    <TableHead className="text-center w-[120px]">Quantity</TableHead>
                                    <TableHead className="text-right">Total</TableHead>
                                    <TableHead className="w-[50px]"></TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {items.length === 0 ? (
                                    <TableRow>
                                        <TableCell colSpan={5} className="h-32 text-center text-muted-foreground">
                                            No items added yet. Search products to add.
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    items.map((item) => (
                                        <TableRow key={item.product.id}>
                                            <TableCell>
                                                <div className="font-medium">{item.product.name}</div>
                                                <div className="text-xs text-muted-foreground line-clamp-1">{item.product.description}</div>
                                            </TableCell>
                                            <TableCell className="text-right">
                                                ₹{(item.product.offerPrice || item.product.price).toLocaleString()}
                                                {item.product.offerPrice && <span className="ml-1 text-xs line-through text-muted-foreground">₹{item.product.price}</span>}
                                            </TableCell>
                                            <TableCell>
                                                <div className="flex items-center justify-center gap-2">
                                                    <Button
                                                        variant="outline"
                                                        size="icon"
                                                        className="h-7 w-7"
                                                        onClick={() => handleUpdateQuantity(item.product.id, item.quantity - 1)}
                                                        disabled={item.quantity <= 1}
                                                    >
                                                        -
                                                    </Button>
                                                    <span className="w-8 text-center text-sm">{item.quantity}</span>
                                                    <Button
                                                        variant="outline"
                                                        size="icon"
                                                        className="h-7 w-7"
                                                        onClick={() => handleUpdateQuantity(item.product.id, item.quantity + 1)}
                                                    >
                                                        +
                                                    </Button>
                                                </div>
                                            </TableCell>
                                            <TableCell className="text-right font-medium">
                                                ₹{((item.product.offerPrice || item.product.price) * item.quantity).toLocaleString()}
                                            </TableCell>
                                            <TableCell>
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    className="h-8 w-8 text-destructive hover:text-destructive/90"
                                                    onClick={() => handleRemoveItem(item.product.id)}
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>
                    </div>

                    {/* Items List (Mobile Cards) */}
                    <div className="md:hidden space-y-4">
                        {items.length === 0 ? (
                            <div className="text-center py-8 text-muted-foreground bg-card rounded-lg border border-dashed">
                                No items added yet
                            </div>
                        ) : (
                            items.map((item) => (
                                <Card key={item.product.id}>
                                    <CardContent className="p-4">
                                        <div className="flex justify-between items-start mb-2">
                                            <div>
                                                <h4 className="font-medium line-clamp-1">{item.product.name}</h4>
                                                <div className="text-sm text-muted-foreground">
                                                    ₹{(item.product.offerPrice || item.product.price).toLocaleString()}
                                                </div>
                                            </div>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                className="h-8 w-8 -mr-2 text-destructive"
                                                onClick={() => handleRemoveItem(item.product.id)}
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </div>
                                        <div className="flex justify-between items-center mt-3">
                                            <div className="flex items-center gap-2 bg-muted/50 rounded-md p-1">
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    className="h-6 w-6"
                                                    onClick={() => handleUpdateQuantity(item.product.id, item.quantity - 1)}
                                                    disabled={item.quantity <= 1}
                                                >
                                                    -
                                                </Button>
                                                <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    className="h-6 w-6"
                                                    onClick={() => handleUpdateQuantity(item.product.id, item.quantity + 1)}
                                                >
                                                    +
                                                </Button>
                                            </div>
                                            <span className="font-bold">
                                                ₹{((item.product.offerPrice || item.product.price) * item.quantity).toLocaleString()}
                                            </span>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))
                        )}
                    </div>

                </div>

                {/* Right Column: Calculations */}
                <div className="lg:col-span-1">
                    <Card className="sticky top-20">
                        <CardHeader className="bg-muted/30 pb-4">
                            <CardTitle className="text-lg flex items-center gap-2">
                                <CreditCard className="h-5 w-5 text-primary" />
                                Payment Summary
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="pt-6 space-y-4">
                            <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">Subtotal</span>
                                <span>₹{subtotal.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">Tax (GST 18%)</span>
                                <span>₹{taxAmount.toLocaleString()}</span>
                            </div>

                            <Separator />

                            <div className="flex justify-between items-center">
                                <span className="font-bold text-lg">Total</span>
                                <span className="font-bold text-xl text-primary">₹{totalAmount.toLocaleString()}</span>
                            </div>

                            {/* Warning if fields missing */}
                            {!selectedCustomer && (
                                <div className="text-xs text-amber-600 bg-amber-50 p-2 rounded mt-2 border border-amber-200">
                                    Please select a customer to proceed.
                                </div>
                            )}
                            {items.length === 0 && (
                                <div className="text-xs text-amber-600 bg-amber-50 p-2 rounded mt-2 border border-amber-200">
                                    Please add items to proceed.
                                </div>
                            )}

                        </CardContent>
                        <CardFooter className="flex-col gap-3 bg-muted/30 pt-6">
                            <Button
                                className="w-full h-11 text-base shadow-md"
                                size="lg"
                                disabled={items.length === 0 || !selectedCustomer}
                                onClick={() => setIsPreviewOpen(true)}
                            >
                                Generate Invoice
                            </Button>
                        </CardFooter>
                    </Card>
                </div>
            </div>
        </div >
    );
}
