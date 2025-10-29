
import React from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../contexts/AppContext';
import Button from '../components/ui/Button';
import { TrashIcon } from '../components/Icons';

const CartPage: React.FC = () => {
  const { cart, cartTotal, updateCartQuantity, removeFromCart } = useAppContext();

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-4xl font-display text-center text-brand-dark mb-12">Your Shopping Bag</h1>
      
      {cart.length === 0 ? (
        <div className="text-center">
          <p className="text-lg text-gray-600">Your cart is empty.</p>
          <Link to="/products">
            <Button className="mt-6">Continue Shopping</Button>
          </Link>
        </div>
      ) : (
        <div className="lg:grid lg:grid-cols-12 lg:gap-x-12 lg:items-start">
          <section className="lg:col-span-7">
            <ul className="border-t border-b border-gray-200 divide-y divide-gray-200">
              {cart.map(item => (
                <li key={item.id} className="flex py-6">
                  <div className="flex-shrink-0 w-24 h-24 border border-gray-200 rounded-md overflow-hidden">
                    <img src={item.images[0]} alt={item.name} className="w-full h-full object-center object-cover" />
                  </div>

                  <div className="ml-4 flex-1 flex flex-col">
                    <div>
                      <div className="flex justify-between text-base font-medium text-gray-900">
                        <h3><Link to={`/product/${item.id}`}>{item.name}</Link></h3>
                        <p className="ml-4">${(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                      <p className="mt-1 text-sm text-gray-500">{item.selectedColor}</p>
                      <p className="mt-1 text-sm text-gray-500">Size: {item.selectedSize}</p>
                    </div>
                    <div className="flex-1 flex items-end justify-between text-sm">
                      <div className="flex items-center border border-gray-200 rounded">
                        <button onClick={() => updateCartQuantity(item.id, item.quantity - 1)} className="px-3 py-1">-</button>
                        <p className="w-8 text-center">{item.quantity}</p>
                        <button onClick={() => updateCartQuantity(item.id, item.quantity + 1)} className="px-3 py-1">+</button>
                      </div>

                      <div className="flex">
                        <button onClick={() => removeFromCart(item.id)} type="button" className="font-medium text-brand-gold hover:text-brand-dark">
                          <TrashIcon className="h-5 w-5"/>
                        </button>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section className="lg:col-span-5 mt-16 rounded-lg bg-brand-beige px-4 py-6 sm:p-6 lg:p-8 lg:mt-0">
            <h2 className="text-lg font-medium text-gray-900">Order summary</h2>
            <div className="mt-6 space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-600">Subtotal</p>
                <p className="text-sm font-medium text-gray-900">${cartTotal.toFixed(2)}</p>
              </div>
              <div className="flex items-center justify-between border-t border-gray-200 pt-4">
                <p className="text-base font-medium text-gray-900">Order total</p>
                <p className="text-base font-medium text-gray-900">${cartTotal.toFixed(2)}</p>
              </div>
            </div>
            <div className="mt-6">
              <Link to="/checkout" className="block">
                <Button className="w-full">Checkout</Button>
              </Link>
            </div>
          </section>
        </div>
      )}
    </div>
  );
};

export default CartPage;
