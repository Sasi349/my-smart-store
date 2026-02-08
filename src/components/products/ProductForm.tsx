'use client';

import { useState, useEffect } from 'react';
import { Product } from '@/data/products';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Package, ImageIcon, IndianRupee, Tag, Barcode, Layers, Upload, X } from 'lucide-react';
import Image from 'next/image';

interface ProductFormProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    product?: Product | null;
    onSave: (product: Partial<Product> & {
        barcode?: string;
        purchasePrice?: number;
        offerPercentage?: number;
        offerPrice?: number;
    }) => void;
}

interface FormData {
    name: string;
    image: string;
    barcode: string;
    price: string;
    purchasePrice: string;
    offerPercentage: string;
    offerPrice: string;
    stock: string;
}

export function ProductForm({ open, onOpenChange, product, onSave }: ProductFormProps) {
    const isEditing = !!product;

    const [formData, setFormData] = useState<FormData>({
        name: '',
        image: '',
        barcode: '',
        price: '',
        purchasePrice: '',
        offerPercentage: '',
        offerPrice: '',
        stock: '',
    });

    const [errors, setErrors] = useState<Partial<FormData>>({});
    const [isDragging, setIsDragging] = useState(false);
    const [imageError, setImageError] = useState(false);

    useEffect(() => {
        if (open) {
            if (product) {
                setFormData({
                    image: product.image || '',
                    name: product.name,
                    price: product.price.toString(),
                    stock: product.stock.toString(),
                    purchasePrice: '', // Add mapping if available
                    offerPercentage: '', // Will be auto-calculated if offerPrice is set
                    offerPrice: product.offerPrice?.toString() || '',
                    barcode: '',
                });
            } else {
                setFormData({
                    image: '',
                    name: '',
                    price: '',
                    stock: '',
                    purchasePrice: '',
                    offerPercentage: '',
                    offerPrice: '',
                    barcode: '',
                });
            }
            setErrors({});
            setImageError(false);
        }
    }, [open, product]);

    const handleChange = (field: keyof FormData, value: string) => {
        if (field === 'image') setImageError(false);
        let processedValue = value;

        // Fields that should be integers (no decimals)
        const integerFields: string[] = [];
        // Fields that allow decimals (max 4 decimal places)
        const decimalFields = ['price', 'purchasePrice', 'offerPrice', 'stock'];
        // Percentage field (0-100, max 2 decimal places)
        const percentageFields = ['offerPercentage'];

        if (integerFields.includes(field)) {
            // Remove any decimal points for integer fields
            processedValue = value.replace(/\./g, '');
        } else if (decimalFields.includes(field)) {
            // Limit to 4 decimal places for price fields
            const parts = value.split('.');
            if (parts.length === 2 && parts[1].length > 4) {
                processedValue = `${parts[0]}.${parts[1].slice(0, 4)}`;
            }
        } else if (percentageFields.includes(field)) {
            // Limit to 2 decimal places and max 100 for percentage
            const parts = value.split('.');
            if (parts.length === 2 && parts[1].length > 2) {
                processedValue = `${parts[0]}.${parts[1].slice(0, 2)}`;
            }
            // Enforce max 100
            const numValue = parseFloat(processedValue);
            if (!isNaN(numValue) && numValue > 100) {
                processedValue = '100';
            }
        }

        // Calculate offer price and discount based on each other
        setFormData(prev => {
            const newData = { ...prev, [field]: processedValue };
            const price = parseFloat(field === 'price' ? processedValue : prev.price);

            // When discount % changes, calculate offer price
            if (field === 'offerPercentage' && !isNaN(price) && price > 0) {
                const discount = parseFloat(processedValue);
                if (!isNaN(discount) && discount >= 0 && discount <= 100) {
                    const calculatedOfferPrice = price - (price * discount / 100);
                    newData.offerPrice = calculatedOfferPrice.toFixed(2);
                } else if (processedValue === '' || processedValue === '0') {
                    newData.offerPrice = '';
                }
            }

            // When offer price changes, calculate discount %
            if (field === 'offerPrice' && !isNaN(price) && price > 0) {
                const offerPrice = parseFloat(processedValue);
                if (!isNaN(offerPrice) && offerPrice >= 0 && offerPrice <= price) {
                    const calculatedDiscount = ((price - offerPrice) / price) * 100;
                    newData.offerPercentage = calculatedDiscount.toFixed(2).replace(/\.00$/, '').replace(/(\.\d)0$/, '$1');
                } else if (processedValue === '') {
                    newData.offerPercentage = '';
                }
            }

            // When price changes, recalculate offer price if discount exists
            if (field === 'price' && processedValue) {
                const newPrice = parseFloat(processedValue);
                const discount = parseFloat(prev.offerPercentage);
                if (!isNaN(newPrice) && !isNaN(discount) && discount >= 0 && discount <= 100) {
                    const calculatedOfferPrice = newPrice - (newPrice * discount / 100);
                    newData.offerPrice = calculatedOfferPrice.toFixed(2);
                }
            }

            return newData;
        });

        if (errors[field]) {
            setErrors(prev => ({ ...prev, [field]: '' }));
        }
    };

    // Prevent scroll wheel from changing number input values
    const handleWheel = (e: React.WheelEvent<HTMLInputElement>) => {
        (e.target as HTMLInputElement).blur();
    };

    // Prevent negative numbers and invalid characters
    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        // Block minus and scientific notation
        if (e.key === '-' || e.key === 'e' || e.key === 'E') {
            e.preventDefault();
        }
    };

    const validateForm = (): boolean => {
        const newErrors: Partial<FormData> = {};

        if (!formData.name.trim()) {
            newErrors.name = 'Product title is required';
        }

        if (!formData.price.trim()) {
            newErrors.price = 'Price is required';
        } else if (isNaN(Number(formData.price)) || Number(formData.price) < 0) {
            newErrors.price = 'Invalid price';
        }

        if (!formData.stock.trim()) {
            newErrors.stock = 'Stock is required';
        } else if (isNaN(Number(formData.stock)) || Number(formData.stock) < 0) {
            newErrors.stock = 'Invalid stock';
        }

        if (formData.purchasePrice && (isNaN(Number(formData.purchasePrice)) || Number(formData.purchasePrice) < 0)) {
            newErrors.purchasePrice = 'Invalid price';
        }

        if (formData.offerPercentage && (isNaN(Number(formData.offerPercentage)) || Number(formData.offerPercentage) < 0 || Number(formData.offerPercentage) > 100)) {
            newErrors.offerPercentage = 'Must be 0-100';
        }

        if (formData.offerPrice && (isNaN(Number(formData.offerPrice)) || Number(formData.offerPrice) < 0)) {
            newErrors.offerPrice = 'Invalid price';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateForm()) return;

        const productData = {
            id: product?.id,
            name: formData.name.trim(),
            image: formData.image.trim() || 'https://images.unsplash.com/photo-1560393464-5c69a73c5770?w=300&h=300&fit=crop',
            price: Number(formData.price),
            stock: Number(formData.stock),
            barcode: formData.barcode.trim() || undefined,
            purchasePrice: formData.purchasePrice ? Number(formData.purchasePrice) : undefined,
            offerPercentage: formData.offerPercentage ? Number(formData.offerPercentage) : undefined,
            offerPrice: formData.offerPrice ? Number(formData.offerPrice) : undefined,
            category: product?.category || 'General',
        };

        onSave(productData);
        onOpenChange(false);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-md w-[95vw] max-h-[90vh] overflow-y-auto p-0 gap-0">
                {/* Header */}
                <DialogHeader className="sticky top-0 bg-background z-10 px-4 py-3 border-b">
                    <DialogTitle className="flex items-center gap-2.5">
                        <div className="p-2 bg-primary/10 rounded-lg">
                            <Package className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                            <span className="text-lg font-semibold">
                                {isEditing ? 'Edit Product' : 'Add Product'}
                            </span>
                            <p className="text-xs text-muted-foreground font-normal">
                                {isEditing ? 'Update product details' : 'Fill in product details'}
                            </p>
                        </div>
                    </DialogTitle>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-0">
                    {/* Basic Info Section */}
                    <div className="p-4 space-y-4 border-b">
                        <div className="flex items-center gap-2 mb-3">
                            <Tag className="h-4 w-4 text-primary" />
                            <span className="text-sm font-semibold">Basic Info</span>
                        </div>

                        {/* Product Title */}
                        <div className="space-y-2">
                            <Label htmlFor="name" className="text-sm font-medium flex items-center gap-1">
                                Product Title
                                <span className="text-red-500 text-xs">*</span>
                            </Label>
                            <Input
                                id="name"
                                type="text"
                                placeholder="Enter product name"
                                value={formData.name}
                                onChange={(e) => handleChange('name', e.target.value)}
                                className={`h-12 text-base ${errors.name ? 'border-red-500 focus-visible:ring-red-500' : ''}`}
                            />
                            {errors.name && (
                                <p className="text-xs text-red-500">{errors.name}</p>
                            )}
                        </div>

                        {/* Barcode */}
                        <div className="space-y-2">
                            <Label htmlFor="barcode" className="text-sm font-medium flex items-center gap-2">
                                <Barcode className="h-3.5 w-3.5 text-muted-foreground" />
                                Barcode
                                <span className="text-muted-foreground text-[10px] bg-muted px-1.5 py-0.5 rounded">Optional</span>
                            </Label>
                            <Input
                                id="barcode"
                                type="text"
                                placeholder="Scan or enter barcode"
                                value={formData.barcode}
                                onChange={(e) => handleChange('barcode', e.target.value)}
                                className="h-12 text-base"
                            />
                        </div>
                    </div>

                    {/* Pricing Section */}
                    <div className="p-4 space-y-4 border-b">
                        <div className="flex items-center gap-2 mb-3">
                            <IndianRupee className="h-4 w-4 text-primary" />
                            <span className="text-sm font-semibold">Pricing</span>
                        </div>

                        {/* Price Row - 2 columns */}
                        <div className="grid grid-cols-2 gap-3">
                            <div className="space-y-2">
                                <Label htmlFor="price" className="text-sm font-medium flex items-center gap-1">
                                    Selling Price
                                    <span className="text-red-500 text-xs">*</span>
                                </Label>
                                <div className="relative">
                                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">₹</span>
                                    <Input
                                        id="price"
                                        type="number"
                                        min="0"
                                        step="0.01"
                                        placeholder="0.00"
                                        value={formData.price}
                                        onChange={(e) => handleChange('price', e.target.value)}
                                        onWheel={handleWheel}
                                        onKeyDown={handleKeyDown}
                                        className={`h-12 text-base pl-7 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none ${errors.price ? 'border-red-500' : ''}`}
                                    />
                                </div>
                                {errors.price && (
                                    <p className="text-xs text-red-500">{errors.price}</p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="purchasePrice" className="text-sm font-medium">
                                    Purchase Price
                                </Label>
                                <div className="relative">
                                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">₹</span>
                                    <Input
                                        id="purchasePrice"
                                        type="number"
                                        min="0"
                                        step="0.01"
                                        placeholder="0.00"
                                        value={formData.purchasePrice}
                                        onChange={(e) => handleChange('purchasePrice', e.target.value)}
                                        onWheel={handleWheel}
                                        onKeyDown={handleKeyDown}
                                        className={`h-12 text-base pl-7 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none ${errors.purchasePrice ? 'border-red-500' : ''}`}
                                    />
                                </div>
                                {errors.purchasePrice && (
                                    <p className="text-xs text-red-500">{errors.purchasePrice}</p>
                                )}
                            </div>
                        </div>

                        {/* Offer Row - 2 columns */}
                        <div className="grid grid-cols-2 gap-3">
                            <div className="space-y-2">
                                <Label htmlFor="offerPercentage" className="text-sm font-medium">
                                    Discount %
                                </Label>
                                <div className="relative">
                                    <Input
                                        id="offerPercentage"
                                        type="number"
                                        min="0"
                                        max="100"
                                        step="1"
                                        placeholder="0"
                                        value={formData.offerPercentage}
                                        onChange={(e) => handleChange('offerPercentage', e.target.value)}
                                        onWheel={handleWheel}
                                        onKeyDown={handleKeyDown}
                                        className={`h-12 text-base pr-8 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none ${errors.offerPercentage ? 'border-red-500' : ''}`}
                                    />
                                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">%</span>
                                </div>
                                {errors.offerPercentage && (
                                    <p className="text-xs text-red-500">{errors.offerPercentage}</p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="offerPrice" className="text-sm font-medium">
                                    Offer Price
                                </Label>
                                <div className="relative">
                                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">₹</span>
                                    <Input
                                        id="offerPrice"
                                        type="number"
                                        min="0"
                                        step="0.01"
                                        placeholder="0.00"
                                        value={formData.offerPrice}
                                        onChange={(e) => handleChange('offerPrice', e.target.value)}
                                        onWheel={handleWheel}
                                        onKeyDown={handleKeyDown}
                                        className={`h-12 text-base pl-7 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none ${errors.offerPrice ? 'border-red-500' : ''}`}
                                    />
                                </div>
                                {errors.offerPrice && (
                                    <p className="text-xs text-red-500">{errors.offerPrice}</p>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Stock Section */}
                    <div className="p-4 space-y-4">
                        <div className="flex items-center gap-2 mb-3">
                            <Layers className="h-4 w-4 text-primary" />
                            <span className="text-sm font-semibold">Inventory</span>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="stock" className="text-sm font-medium flex items-center gap-1">
                                Current Stock
                                <span className="text-red-500 text-xs">*</span>
                            </Label>
                            <Input
                                id="stock"
                                type="number"
                                min="0"
                                step="1"
                                placeholder="0"
                                value={formData.stock}
                                onChange={(e) => handleChange('stock', e.target.value)}
                                onWheel={handleWheel}
                                onKeyDown={handleKeyDown}
                                className={`h-12 text-base [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none ${errors.stock ? 'border-red-500' : ''}`}
                            />
                            {errors.stock && (
                                <p className="text-xs text-red-500">{errors.stock}</p>
                            )}
                        </div>
                    </div>

                    {/* Image Upload Section */}
                    <div className="p-4 bg-muted/30 border-b">
                        <div className="flex items-center gap-2 mb-3">
                            <ImageIcon className="h-4 w-4 text-primary" />
                            <span className="text-sm font-semibold">Product Image</span>
                        </div>
                        <div
                            className={`relative w-full h-32 rounded-xl border-2 border-dashed transition-all duration-200 flex flex-col items-center justify-center gap-2 cursor-pointer
                                ${isDragging
                                    ? 'border-primary bg-primary/5'
                                    : 'border-border bg-background hover:border-primary/50 hover:bg-muted/50'
                                }
                                ${formData.image ? 'border-solid' : ''}
                            `}
                            onDragOver={(e) => {
                                e.preventDefault();
                                setIsDragging(true);
                            }}
                            onDragLeave={() => setIsDragging(false)}
                            onDrop={(e) => {
                                e.preventDefault();
                                setIsDragging(false);
                                // TODO: Handle file drop
                                const files = e.dataTransfer.files;
                                if (files.length > 0) {
                                    console.log('File dropped:', files[0]);
                                    // Will implement actual upload later
                                }
                            }}
                            onClick={() => {
                                // TODO: Open file picker
                                console.log('Open file picker');
                            }}
                        >
                            {formData.image && !imageError ? (
                                <>
                                    <Image
                                        src={formData.image}
                                        alt="Preview"
                                        fill
                                        className="object-contain p-2 rounded-xl"
                                        onError={() => setImageError(true)}
                                    />
                                    <button
                                        type="button"
                                        className="absolute top-2 right-2 p-1.5 bg-background/90 rounded-full shadow-md hover:bg-background transition-colors"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            handleChange('image', '');
                                        }}
                                    >
                                        <X className="h-4 w-4 text-muted-foreground" />
                                    </button>
                                </>
                            ) : (
                                <>
                                    <div className={`p-3 rounded-full transition-colors ${isDragging ? 'bg-primary/10' : 'bg-muted'}`}>
                                        {imageError ? (
                                            <ImageIcon className="h-6 w-6 text-red-400" />
                                        ) : (
                                            <Upload className={`h-6 w-6 ${isDragging ? 'text-primary' : 'text-muted-foreground'}`} />
                                        )}
                                    </div>
                                    <div className="text-center">
                                        <p className="text-sm font-medium">
                                            {imageError ? 'Invalid Image URL' : (isDragging ? 'Drop image here' : 'Drag & drop image')}
                                        </p>
                                        <p className="text-xs text-muted-foreground mt-0.5">
                                            {imageError ? 'Click to upload specific image' : 'or click to browse'}
                                        </p>
                                    </div>
                                    {imageError && formData.image && (
                                        <button
                                            type="button"
                                            className="absolute top-2 right-2 p-1.5 bg-background/90 rounded-full shadow-md hover:bg-background transition-colors"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                handleChange('image', '');
                                                setImageError(false);
                                            }}
                                        >
                                            <X className="h-4 w-4 text-muted-foreground" />
                                        </button>
                                    )}
                                </>
                            )}
                        </div>
                    </div>

                    {/* Sticky Action Buttons */}
                    <div className="sticky bottom-0 p-4 bg-background border-t flex gap-3">
                        <Button
                            type="button"
                            variant="outline"
                            className="flex-1 h-12 text-base"
                            onClick={() => onOpenChange(false)}
                        >
                            Cancel
                        </Button>
                        <Button type="submit" className="flex-1 h-12 text-base font-semibold">
                            {isEditing ? 'Update' : 'Add Product'}
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog >
    );
}
