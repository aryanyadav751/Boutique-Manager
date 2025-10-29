
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import { getFeaturedProducts } from '../services/mockApi';
import ProductCard from '../components/customer/ProductCard';
import Button from '../components/ui/Button';

const HomePage: React.FC = () => {
    const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchProducts = async () => {
            setIsLoading(true);
            const products = await getFeaturedProducts();
            setFeaturedProducts(products);
            setIsLoading(false);
        };
        fetchProducts();
    }, []);

    return (
        <div>
            {/* Hero Section */}
            <section className="relative bg-brand-beige h-[60vh] flex items-center">
                <div className="absolute inset-0 bg-cover bg-center opacity-40" style={{ backgroundImage: "url('https://picsum.photos/id/237/1800/1200')" }}></div>
                <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl md:text-6xl font-display text-brand-dark">Timeless Elegance</h1>
                    <p className="mt-4 text-lg text-brand-dark max-w-2xl mx-auto">Discover our curated collection of fashion that transcends trends.</p>
                    <Link to="/products">
                        <Button className="mt-8">Shop New Arrivals</Button>
                    </Link>
                </div>
            </section>

            {/* Featured Products Section */}
            <section className="py-20">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-display text-center text-brand-dark">Featured Products</h2>
                    <div className="mt-10 grid grid-cols-1 gap-y-10 gap-x-6 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
                        {isLoading ? (
                            Array.from({ length: 4 }).map((_, index) => (
                                <div key={index} className="animate-pulse">
                                    <div className="h-80 w-full bg-gray-300"></div>
                                    <div className="h-4 mt-4 bg-gray-300 w-3/4"></div>
                                    <div className="h-4 mt-2 bg-gray-300 w-1/2"></div>
                                </div>
                            ))
                        ) : (
                            featuredProducts.map(product => (
                                <ProductCard key={product.id} product={product} />
                            ))
                        )}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HomePage;
