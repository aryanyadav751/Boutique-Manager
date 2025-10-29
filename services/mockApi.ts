
import { MOCK_PRODUCTS } from '../constants';
import { Product, Order, Coupon, CartItem } from '../types';

// Simulate network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));


let mockCoupons: Coupon[] = [
    { id: 1, code: 'SAVE10', discountType: 'percentage', discountValue: 10, expiryDate: '2099-12-31', usageCount: 52 },
    { id: 2, code: 'BBS25', discountType: 'fixed', discountValue: 25, usageCount: 18 },
    { id: 3, code: 'EXPIRED', discountType: 'percentage', discountValue: 15, expiryDate: '2020-01-01', usageCount: 5 },
];

export const getProducts = async (): Promise<Product[]> => {
  await delay(500);
  return MOCK_PRODUCTS;
};

export const getProductById = async (id: number): Promise<Product | undefined> => {
  await delay(500);
  return MOCK_PRODUCTS.find(p => p.id === id);
};

export const getFeaturedProducts = async (): Promise<Product[]> => {
    await delay(500);
    return MOCK_PRODUCTS.slice(0, 4);
}

const MOCK_ORDERS: Order[] = [
    { id: 'ORD001', customerName: 'Alice Johnson', date: '2023-10-26', total: 120.00, status: 'Delivered', items: [{...MOCK_PRODUCTS[0], quantity: 1, selectedColor: 'Pastel Pink', selectedSize: 'M'}] as CartItem[] },
    { id: 'ORD002', customerName: 'Bob Williams', date: '2023-10-25', total: 250.00, status: 'Shipped', items: [{...MOCK_PRODUCTS[1], quantity: 1, selectedColor: 'Beige', selectedSize: 'L'}] as CartItem[] },
    { id: 'ORD003', customerName: 'Charlie Brown', date: '2023-10-24', total: 170.00, status: 'Pending', items: [{...MOCK_PRODUCTS[2], quantity: 2, selectedColor: 'Ivory', selectedSize: 'S'}] as CartItem[] },
    { id: 'ORD004', customerName: 'Diana Prince', date: '2023-10-22', total: 95.00, status: 'Cancelled', items: [{...MOCK_PRODUCTS[3], quantity: 1, selectedColor: 'Gold', selectedSize: 'M'}] as CartItem[] },
];

export const getMockOrders = async (): Promise<Order[]> => {
    await delay(500);
    return MOCK_ORDERS;
};

export const getMockOrderById = async (id: string): Promise<Order | undefined> => {
    await delay(600);
    return MOCK_ORDERS.find(order => order.id.toUpperCase() === id.toUpperCase());
};

export const getMockCoupons = async (): Promise<Coupon[]> => {
    await delay(300);
    return JSON.parse(JSON.stringify(mockCoupons)); // Return a copy
};

export const validateCoupon = async (code: string): Promise<Coupon | null> => {
    await delay(400);
    const couponIndex = mockCoupons.findIndex(c => c.code.toUpperCase() === code.toUpperCase());

    if (couponIndex === -1) {
        return null; // Not found
    }
    
    const coupon = mockCoupons[couponIndex];

    // Check for expiry date
    if (coupon.expiryDate) {
        const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
        if (coupon.expiryDate < today) {
            return null; // Coupon is expired
        }
    }
    
    // Increment usage count on successful validation
    mockCoupons[couponIndex].usageCount++;

    return coupon;
}