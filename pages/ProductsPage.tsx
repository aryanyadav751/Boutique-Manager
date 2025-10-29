
import React, { useState, useEffect, useMemo } from 'react';
import { Product } from '../types';
import { getProducts } from '../services/mockApi';
import ProductCard from '../components/customer/ProductCard';

const ProductsPage: React.FC = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');
    
    const categories = useMemo(() => {
        const allCategories = products.map(p => p.category);
        return ['all', ...Array.from(new Set(allCategories))];
    }, [products]);

    const maxPrice = useMemo(() => {
        if (products.length === 0) return 1000;
        return Math.ceil(Math.max(...products.map(p => p.price)));
    }, [products]);

    const [priceRange, setPriceRange] = useState(maxPrice);

     useEffect(() => {
        if (!isLoading) {
            setPriceRange(maxPrice);
        }
    }, [maxPrice, isLoading]);

    useEffect(() => {
        const fetchProducts = async () => {
            setIsLoading(true);
            const products = await getProducts();
            setProducts(products);
            setIsLoading(false);
        };
        fetchProducts();
    }, []);

    const filteredProducts = useMemo(() => {
        return products.filter(product => {
            const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                                  product.description.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
            const matchesPrice = product.price <= priceRange;

            return matchesSearch && matchesCategory && matchesPrice;
        });
    }, [products, searchTerm, selectedCategory, priceRange]);

    return (
        <div className="bg-brand-ivory">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-display text-brand-dark">Shop Our Collection</h1>
                    <p className="mt-2 text-md text-gray-600">Find your next favorite piece.</p>
                </div>
                
                {/* Filters */}
                <div className="mb-12 p-6 bg-brand-beige/50 rounded-lg grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
                    <div className="md:col-span-1">
                        <label htmlFor="search" className="block text-sm font-medium text-gray-700">Keyword Search</label>
                        <input
                            type="text"
                            id="search"
                            placeholder="e.g., dress, skirt..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-gold focus:border-brand-gold"
                        />
                    </div>
                    <div className="md:col-span-1">
                        <label htmlFor="category" className="block text-sm font-medium text-gray-700">Category</label>
                        <select
                            id="category"
                            value={selectedCategory}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                             className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-gold focus:border-brand-gold bg-white"
                        >
                            {categories.map(cat => (
                                <option key={cat} value={cat} className="capitalize">{cat === 'all' ? 'All Categories' : cat}</option>
                            ))}
                        </select>
                    </div>
                    <div className="md:col-span-1">
                        <label htmlFor="price" className="block text-sm font-medium text-gray-700">
                            Price up to: <span className="font-bold text-brand-dark">${priceRange}</span>
                        </label>
                        <input
                            type="range"
                            id="price"
                            min="0"
                            max={maxPrice}
                            value={priceRange}
                            onChange={(e) => setPriceRange(Number(e.target.value))}
                            className="mt-2 w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-brand-gold"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-y-10 gap-x-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8">
                    {isLoading ? (
                        Array.from({ length: 8 }).map((_, index) => (
                            <div key={index} className="animate-pulse">
                                <div className="h-80 w-full bg-gray-300 rounded-md"></div>
                                <div className="h-4 mt-4 bg-gray-300 rounded w-3/4"></div>
                                <div className="h-4 mt-2 bg-gray-300 rounded w-1/2"></div>
                            </div>
                        ))
                    ) : filteredProducts.length > 0 ? (
                        filteredProducts.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))
                    ) : (
                        <div className="col-span-full text-center py-12">
                            <h3 className="text-xl font-semibold text-brand-dark">No Products Found</h3>
                            <p className="mt-2 text-gray-600">Try adjusting your filters to find what you're looking for.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProductsPage;