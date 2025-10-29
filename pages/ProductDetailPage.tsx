
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Product } from '../types';
import { getProductById } from '../services/mockApi';
import { useAppContext } from '../contexts/AppContext';
import Button from '../components/ui/Button';
import AiRecommender from '../components/customer/AiRecommender';

const ProductDetailPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const [product, setProduct] = useState<Product | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [selectedColor, setSelectedColor] = useState<string>('');
    const [selectedSize, setSelectedSize] = useState<string>('');
    const [quantity, setQuantity] = useState(1);
    const { addToCart, cart } = useAppContext();

    useEffect(() => {
        const fetchProduct = async () => {
            if (id) {
                setIsLoading(true);
                const fetchedProduct = await getProductById(parseInt(id, 10));
                setProduct(fetchedProduct || null);
                if (fetchedProduct) {
                    setSelectedColor(fetchedProduct.colors[0]);
                    setSelectedSize(fetchedProduct.sizes[0]);
                }
                setIsLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    const handleAddToCart = () => {
        if (product) {
            // Pre-emptive check before calling context function
            const quantityInCart = cart
                .filter(item => item.id === product.id)
                .reduce((sum, item) => sum + item.quantity, 0);

            if (quantityInCart + quantity > product.stock) {
                alert(`You already have ${quantityInCart} in your cart. You can't add ${quantity} more as there are only ${product.stock} available.`);
                return;
            }
            addToCart(product, quantity, selectedSize, selectedColor);
            alert(`${quantity} x ${product.name} added to cart!`);
        }
    };

    if (isLoading) return <div className="text-center py-20">Loading...</div>;
    if (!product) return <div className="text-center py-20">Product not found.</div>;

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="lg:grid lg:grid-cols-2 lg:gap-x-8 lg:items-start">
                {/* Image gallery */}
                <div className="flex flex-col-reverse">
                    <div className="w-full aspect-w-1 aspect-h-1">
                        <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover object-center sm:rounded-lg" />
                    </div>
                </div>

                {/* Product info */}
                <div className="mt-10 px-4 sm:px-0 sm:mt-16 lg:mt-0">
                    <h1 className="text-3xl font-display text-brand-dark">{product.name}</h1>
                    <div className="mt-3">
                        <p className="text-3xl text-brand-dark">${product.price.toFixed(2)}</p>
                    </div>
                     <div className="mt-3">
                        <p className="text-sm text-gray-500">{product.stock} in stock</p>
                    </div>
                    <div className="mt-6">
                        <h3 className="sr-only">Description</h3>
                        <div className="text-base text-gray-700 space-y-6" dangerouslySetInnerHTML={{ __html: product.description }} />
                    </div>

                    <form className="mt-6">
                        {/* Colors */}
                        <div>
                            <h3 className="text-sm text-gray-600">Color</h3>
                            <div className="flex items-center space-x-3 mt-2">
                                {product.colors.map(color => (
                                    <button key={color} type="button" onClick={() => setSelectedColor(color)} className={`relative -m-0.5 flex items-center justify-center rounded-full p-0.5 focus:outline-none ${selectedColor === color ? 'ring-2 ring-offset-1 ring-brand-gold' : ''}`}>
                                        <span style={{ backgroundColor: color.toLowerCase().replace(' ', '') }} className="h-8 w-8 rounded-full border border-black border-opacity-10" />
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Sizes */}
                        <div className="mt-8">
                             <div className="flex items-center justify-between">
                                <h3 className="text-sm text-gray-600">Size</h3>
                             </div>
                            <div className="grid grid-cols-4 gap-4 sm:grid-cols-8 lg:grid-cols-4 mt-2">
                                {product.sizes.map(size => (
                                    <button key={size} type="button" onClick={() => setSelectedSize(size)} className={`group relative border rounded-md py-3 px-4 flex items-center justify-center text-sm font-medium uppercase hover:bg-gray-50 focus:outline-none sm:flex-1 ${selectedSize === size ? 'bg-brand-dark text-white' : 'bg-white text-gray-900'}`}>
                                        {size}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="mt-8 flex items-stretch space-x-4">
                            <div className="flex items-center border border-gray-300 rounded-sm">
                                <button type="button" onClick={() => setQuantity(q => Math.max(1, q - 1))} className="px-4 h-full text-lg">-</button>
                                <input
                                    type="number"
                                    value={quantity}
                                    min="1"
                                    max={product.stock}
                                    onChange={(e) => setQuantity(Math.min(product.stock, Math.max(1, Number(e.target.value))))}
                                    className="w-16 text-center border-l border-r h-full focus:outline-none"
                                />
                                <button type="button" onClick={() => setQuantity(q => Math.min(product.stock, q + 1))} className="px-4 h-full text-lg">+</button>
                            </div>
                            <Button type="button" onClick={handleAddToCart} className="flex-1">Add to bag</Button>
                        </div>
                    </form>

                    <AiRecommender product={product} />
                </div>
            </div>
        </div>
    );
};

export default ProductDetailPage;