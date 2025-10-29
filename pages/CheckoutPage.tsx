
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../contexts/AppContext';
import Button from '../components/ui/Button';

const CheckoutPage: React.FC = () => {
    const { cart, cartTotal, finalTotal, discount, appliedCoupon, applyCoupon, removeCoupon, clearCart } = useAppContext();
    const navigate = useNavigate();
    const [isProcessing, setIsProcessing] = useState(false);
    const [couponCode, setCouponCode] = useState('');
    const [couponMessage, setCouponMessage] = useState({ text: '', isError: false });
    const [isApplyingCoupon, setIsApplyingCoupon] = useState(false);

    const handleApplyCoupon = async () => {
        if (!couponCode.trim()) return;
        setIsApplyingCoupon(true);
        setCouponMessage({ text: '', isError: false });
        const result = await applyCoupon(couponCode);
        setCouponMessage({ text: result.message, isError: !result.success });
        if (result.success) {
            setCouponCode('');
        }
        setIsApplyingCoupon(false);
    };

    const handleMockPayment = () => {
        setIsProcessing(true);
        // Simulate Razorpay payment
        setTimeout(() => {
            alert('Payment Successful! Thank you for your order.');
            clearCart();
            navigate('/');
        }, 2000);
    };

    if (cart.length === 0 && !isProcessing) {
        return (
            <div className="text-center py-20">
                <h1 className="text-2xl">Your cart is empty.</h1>
                <Button onClick={() => navigate('/products')} className="mt-4">Go Shopping</Button>
            </div>
        );
    }
    
    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <h1 className="text-4xl font-display text-center text-brand-dark mb-12">Checkout</h1>
            <div className="lg:grid lg:grid-cols-2 lg:gap-x-12">
                <div>
                    <h2 className="text-xl font-semibold mb-4">Shipping Information</h2>
                    <form className="space-y-4">
                        <input type="text" placeholder="Full Name" className="w-full p-3 border border-gray-300 rounded" />
                        <input type="email" placeholder="Email" className="w-full p-3 border border-gray-300 rounded" />
                        <input type="text" placeholder="Address" className="w-full p-3 border border-gray-300 rounded" />
                        <div className="flex space-x-4">
                            <input type="text" placeholder="City" className="w-1/2 p-3 border border-gray-300 rounded" />
                            <input type="text" placeholder="Postal Code" className="w-1/2 p-3 border border-gray-300 rounded" />
                        </div>
                    </form>

                    <div className="mt-8">
                         <h2 className="text-xl font-semibold mb-4">Discount Code</h2>
                        {!appliedCoupon ? (
                            <div>
                                <div className="flex space-x-2">
                                <input
                                    type="text"
                                    id="coupon"
                                    value={couponCode}
                                    onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                                    placeholder="Enter coupon code"
                                    className="w-full p-3 border border-gray-300 rounded"
                                />
                                <Button variant="secondary" onClick={handleApplyCoupon} disabled={isApplyingCoupon || !couponCode.trim()}>
                                    {isApplyingCoupon ? '...' : 'Apply'}
                                </Button>
                                </div>
                                {couponMessage.text && <p className={`mt-2 text-sm ${couponMessage.isError ? 'text-red-600' : 'text-green-600'}`}>{couponMessage.text}</p>}
                            </div>
                        ) : (
                            <div className="flex justify-between items-center bg-green-50 border border-green-200 p-3 rounded">
                                <p className="text-sm text-green-700">Coupon applied: <span className="font-semibold">{appliedCoupon.code}</span></p>
                                <button onClick={removeCoupon} className="font-medium text-sm text-red-600 hover:text-red-800">Remove</button>
                            </div>
                        )}
                    </div>

                </div>
                <div className="mt-10 lg:mt-0">
                    <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
                    <div className="bg-brand-beige p-6 rounded-lg">
                        {cart.map(item => (
                            <div key={item.id} className="flex justify-between items-center py-2 border-b last:border-b-0">
                                <div>
                                    <p className="font-semibold">{item.name} <span className="text-sm font-normal">x {item.quantity}</span></p>
                                    <p className="text-sm text-gray-600">{item.selectedSize} / {item.selectedColor}</p>
                                </div>
                                <p>${(item.price * item.quantity).toFixed(2)}</p>
                            </div>
                        ))}

                        <div className="pt-4 mt-4 border-t space-y-2">
                             <div className="flex justify-between text-sm">
                                <p>Subtotal</p>
                                <p>${cartTotal.toFixed(2)}</p>
                            </div>
                             {discount > 0 && (
                                <div className="flex justify-between text-sm text-green-600">
                                    <p>Discount ({appliedCoupon?.code})</p>
                                    <p>-${discount.toFixed(2)}</p>
                                </div>
                            )}
                            <div className="flex justify-between font-bold text-lg pt-2 border-t">
                                <p>Total</p>
                                <p>${finalTotal.toFixed(2)}</p>
                            </div>
                        </div>

                    </div>
                    <div className="mt-8">
                        <Button onClick={handleMockPayment} className="w-full" disabled={isProcessing}>
                            {isProcessing ? 'Processing...' : `Pay with Razorpay - $${finalTotal.toFixed(2)}`}
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CheckoutPage;
