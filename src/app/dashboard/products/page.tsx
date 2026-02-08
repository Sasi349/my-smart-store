'use client';

import { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/auth-store';
import { getProducts, searchProducts, Product } from '@/data/products';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { ProductForm } from '@/components/products/ProductForm';
import { Package, Search, ArrowLeft, ArrowUpDown, Plus, ImageIcon } from 'lucide-react';
import Image from 'next/image';

const ProductImage = ({ src, alt }: { src: string; alt: string }) => {
    const [imageError, setImageError] = useState(false);

    if (imageError || !src) {
        return (
            <div className="w-full h-full flex flex-col items-center justify-center bg-muted/50 text-muted-foreground p-2">
                <ImageIcon className="h-8 w-8 opacity-40 mb-1" />
                <span className="text-[10px] opacity-60 font-medium">No Image</span>
            </div>
        );
    }

    return (
        <Image
            src={src}
            alt={alt}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-200"
            sizes="(max-width: 640px) 50vw, (max-width: 768px) 25vw, (max-width: 1024px) 20vw, 14vw"
            onError={() => setImageError(true)}
        />
    );
};

type SortOption = 'name-asc' | 'name-desc' | 'price-asc' | 'price-desc' | 'stock-asc' | 'stock-desc';

export default function ProductsPage() {
    const router = useRouter();
    const { user, isAuthenticated } = useAuthStore();
    const [searchQuery, setSearchQuery] = useState('');
    const [sortBy, setSortBy] = useState<SortOption>('name-asc');
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

    const allProducts = getProducts();

    const filteredAndSortedProducts = useMemo(() => {
        let result = searchQuery.trim() ? searchProducts(searchQuery) : [...allProducts];

        // Sort products
        result.sort((a, b) => {
            switch (sortBy) {
                case 'name-asc':
                    return a.name.localeCompare(b.name);
                case 'name-desc':
                    return b.name.localeCompare(a.name);
                case 'price-asc':
                    return a.price - b.price;
                case 'price-desc':
                    return b.price - a.price;
                case 'stock-asc':
                    return a.stock - b.stock;
                case 'stock-desc':
                    return b.stock - a.stock;
                default:
                    return 0;
            }
        });

        return result;
    }, [searchQuery, allProducts, sortBy]);

    const getStockBadgeStyle = (stock: number) => {
        if (stock === 0) {
            return 'bg-red-500 text-white';
        } else if (stock <= 20) {
            return 'bg-amber-500 text-white';
        }
        return 'bg-emerald-500 text-white';
    };

    const getStockLabel = (stock: number) => {
        if (stock === 0) {
            return 'Out of Stock';
        }
        return `In Stock ${stock}`;
    };

    const handleAddProduct = () => {
        setSelectedProduct(null);
        setIsFormOpen(true);
    };

    const handleViewProduct = (product: Product) => {
        setSelectedProduct(product);
        setIsFormOpen(true);
    };

    const handleSaveProduct = (productData: Partial<Product>) => {
        // TODO: Implement save logic (API call)
        console.log('Saving product:', productData);
        // For now, just close the form
        setIsFormOpen(false);
        setSelectedProduct(null);
    };

    return (
        <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-b from-background to-muted/20">
            <div className="max-w-6xl mx-auto px-3 py-3 md:py-4">
                {/* Header Section */}
                <div className="flex flex-col gap-2 mb-3">
                    {/* Back Button & Title Row */}
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => router.push('/dashboard')}
                                className="h-8 w-8"
                            >
                                <ArrowLeft className="h-4 w-4" />
                            </Button>
                            <div className="flex items-center gap-1.5">
                                <div className="p-1.5 bg-primary/10 rounded-md">
                                    <Package className="h-4 w-4 text-primary" />
                                </div>
                                <h1 className="text-lg font-bold">Products</h1>
                                <span className="sm:hidden ml-2 px-2 py-0.5 rounded-full bg-primary/10 text-xs font-bold text-primary">
                                    {filteredAndSortedProducts.length}
                                </span>
                            </div>
                        </div>
                        {/* Total Count & Add Button */}
                        <div className="flex items-center gap-2">
                            <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 bg-primary/10 rounded-full">
                                <span className="text-xs text-muted-foreground">Total Products:</span>
                                <span className="text-xs font-bold text-primary">
                                    {filteredAndSortedProducts.length}
                                </span>
                            </div>
                            <Button
                                size="sm"
                                className="h-7 text-xs gap-1"
                                onClick={handleAddProduct}
                            >
                                <Plus className="h-3.5 w-3.5" />
                                <span className="hidden sm:inline">Add Product</span>
                                <span className="sm:hidden">Add</span>
                            </Button>
                        </div>
                    </div>

                    {/* Search & Sort Row */}
                    <div className="flex gap-2">
                        <div className="relative flex-1">
                            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                            <Input
                                type="text"
                                placeholder="Search products..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="pl-8 h-9 text-sm bg-background"
                            />
                        </div>
                        <Select value={sortBy} onValueChange={(value: string) => setSortBy(value as SortOption)}>
                            <SelectTrigger className="w-[130px] h-9 text-xs">
                                <ArrowUpDown className="h-3 w-3 mr-1" />
                                <SelectValue placeholder="Sort" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="name-asc" className="text-xs">Title A-Z</SelectItem>
                                <SelectItem value="name-desc" className="text-xs">Title Z-A</SelectItem>
                                <SelectItem value="price-asc" className="text-xs">Price: Low</SelectItem>
                                <SelectItem value="price-desc" className="text-xs">Price: High</SelectItem>
                                <SelectItem value="stock-asc" className="text-xs">Stock: Low</SelectItem>
                                <SelectItem value="stock-desc" className="text-xs">Stock: High</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                {/* Products Grid */}
                {filteredAndSortedProducts.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-16 text-center">
                        <Package className="h-16 w-16 text-muted-foreground/50 mb-4" />
                        <h3 className="text-lg font-medium text-muted-foreground">No products found</h3>
                        <p className="text-sm text-muted-foreground/70 mt-1">
                            Try adjusting your search query
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 gap-1.5 md:gap-2">
                        {filteredAndSortedProducts.map((product) => (
                            <Card
                                key={product.id}
                                className="group overflow-hidden border-border/50 hover:border-primary/30 hover:shadow-md transition-all duration-200 flex flex-col p-0"
                            >
                                {/* Product Image Container */}
                                <div className="relative aspect-square bg-muted/30 overflow-hidden">
                                    <ProductImage
                                        src={product.image}
                                        alt={product.name}
                                    />
                                    {/* Stock Badge */}
                                    <div
                                        className={`absolute top-1 right-1 px-1.5 py-0.5 rounded-full text-[8px] font-medium shadow-sm ${getStockBadgeStyle(
                                            product.stock
                                        )}`}
                                    >
                                        {getStockLabel(product.stock)}
                                    </div>
                                </div>

                                {/* Product Details */}
                                <CardContent className="p-2 flex flex-col flex-1">
                                    {/* Product Title */}
                                    <h3
                                        className="font-medium text-[11px] leading-tight line-clamp-2 min-h-[28px] mb-1"
                                        title={product.name}
                                    >
                                        {product.name}
                                    </h3>

                                    {/* Price */}
                                    <div className="flex items-center gap-1.5 mb-1.5 flex-wrap">
                                        {product.offerPrice && product.offerPrice < product.price ? (
                                            <>
                                                <span className="text-sm font-bold text-primary">
                                                    ₹{product.offerPrice.toLocaleString('en-IN')}
                                                </span>
                                                <span className="text-[10px] text-muted-foreground line-through decoration-muted-foreground/70">
                                                    ₹{product.price.toLocaleString('en-IN')}
                                                </span>
                                                <span className="text-[9px] font-bold text-green-600 bg-green-100 dark:bg-green-900/30 dark:text-green-400 px-1 py-0.5 rounded-[3px]">
                                                    {Math.round(((product.price - product.offerPrice) / product.price) * 100)}% OFF
                                                </span>
                                            </>
                                        ) : (
                                            <span className="text-sm font-bold text-primary">
                                                ₹{product.price.toLocaleString('en-IN')}
                                            </span>
                                        )}
                                    </div>

                                    {/* View Button */}
                                    <Button
                                        className="w-full h-7 text-xs mt-auto"
                                        size="sm"
                                        onClick={() => handleViewProduct(product)}
                                    >
                                        View
                                    </Button>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}
            </div>

            {/* Product Form Dialog */}
            <ProductForm
                open={isFormOpen}
                onOpenChange={setIsFormOpen}
                product={selectedProduct}
                onSave={handleSaveProduct}
            />
        </div>
    );
}
