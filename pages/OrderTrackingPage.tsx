
import React, { useState } from 'react';
import { Order } from '../types';
import { getMockOrderById } from '../services/mockApi';
import Button from '../components/ui/Button';
import OrderStatusTracker from '../components/customer/OrderStatusTracker';

const OrderTrackingPage: React.FC = () => {
    const [orderId, setOrderId] = useState('');
    const [order, setOrder] = useState<Order | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string>('');

    const handleTrackOrder = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!orderId.trim()) return;

        setIsLoading(true);
        setError('');
        setOrder(null);

        const foundOrder = await getMockOrderById(orderId.trim());

        if (foundOrder) {
            setOrder(foundOrder);
        } else {
            setError('Order not found. Please check the ID and try again.');
        }

        setIsLoading(false);
    };

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="max-w-2xl mx-auto text-center">
                <h1 className="text-4xl font-display text-brand-dark">Track Your Order</h1>
                <p className="mt-4 text-lg text-gray-600">Enter your order ID to see its current status.</p>
            </div>

            <div className="max-w-md mx-auto mt-10">
                <form onSubmit={handleTrackOrder} className="flex space-x-2">
                    <input
                        type="text"
                        value={orderId}
                        onChange={(e) => setOrderId(e.target.value)}
                        placeholder="e.g., ORD001"
                        className="w-full p-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-gold focus:border-brand-gold"
                    />
                    <Button type="submit" disabled={isLoading || !orderId.trim()}>
                        {isLoading ? 'Searching...' : 'Track'}
                    </Button>
                </form>

                {error && <p className="mt-4 text-center text-red-600">{error}</p>}
            </div>

            {isLoading && (
                <div className="text-center mt-10">
                    <p>Loading order details...</p>
                </div>
            )}

            {order && (
                <div className="max-w-4xl mx-auto mt-12 bg-white shadow-md rounded-lg p-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 text-center md:text-left">
                        <div>
                            <h3 className="text-sm text-gray-500">Order ID</h3>
                            <p className="font-semibold text-brand-dark">{order.id}</p>
                        </div>
                        <div>
                            <h3 className="text-sm text-gray-500">Date Placed</h3>
                            <p className="font-semibold text-brand-dark">{order.date}</p>
                        </div>
                        <div>
                            <h3 className="text-sm text-gray-500">Total Amount</h3>
                            <p className="font-semibold text-brand-dark">${order.total.toFixed(2)}</p>
                        </div>
                    </div>
                    
                    <div className="mt-8 pt-8 border-t">
                        <OrderStatusTracker status={order.status} />
                    </div>

                    <div className="mt-12">
                         <h3 className="text-lg font-semibold text-brand-dark mb-4">Items in this order</h3>
                         <ul className="space-y-4">
                             {order.items.map(item => (
                                 <li key={item.id} className="flex items-center">
                                     <img src={item.images[0]} alt={item.name} className="w-16 h-16 rounded-md object-cover mr-4" />
                                     <div>
                                         <p className="font-semibold">{item.name}</p>
                                         <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                                     </div>
                                     <p className="ml-auto font-medium">${(item.price * item.quantity).toFixed(2)}</p>
                                 </li>
                             ))}
                         </ul>
                    </div>
                </div>
            )}
        </div>
    );
};

export default OrderTrackingPage;
