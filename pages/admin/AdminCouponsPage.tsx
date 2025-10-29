import React, { useState, useEffect, useMemo } from 'react';
import { Coupon } from '../../types';
import { getMockCoupons } from '../../services/mockApi';
import Button from '../../components/ui/Button';
import { XIcon } from '../../components/Icons';

interface CouponModalProps {
    coupon: Coupon | null;
    onSave: (coupon: Omit<Coupon, 'id' | 'usageCount'> & { id?: number }) => void;
    onClose: () => void;
}

type SortConfig = {
    key: keyof Coupon;
    direction: 'ascending' | 'descending';
} | null;


const CouponModal: React.FC<CouponModalProps> = ({ coupon, onSave, onClose }) => {
    const [code, setCode] = useState(coupon?.code || '');
    const [discountType, setDiscountType] = useState<'percentage' | 'fixed'>(coupon?.discountType || 'percentage');
    const [discountValue, setDiscountValue] = useState<number | string>(coupon?.discountValue || '');
    const [expiryDate, setExpiryDate] = useState(coupon?.expiryDate || '');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const value = Number(discountValue);
        if (code && value > 0) {
            onSave({
                id: coupon?.id,
                code: code.toUpperCase(),
                discountType,
                discountValue: value,
                expiryDate: expiryDate || undefined,
            });
        } else {
            alert('Please fill in all fields with valid values.');
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center">
            <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-brand-dark">{coupon ? 'Edit Coupon' : 'Add New Coupon'}</h2>
                    <button onClick={onClose}><XIcon className="w-6 h-6" /></button>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label htmlFor="code" className="block text-sm font-medium text-gray-700">Coupon Code</label>
                        <input
                            type="text"
                            id="code"
                            value={code}
                            onChange={(e) => setCode(e.target.value)}
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-gold focus:border-brand-gold"
                            required
                        />
                    </div>
                    <div>
                        <label htmlFor="discountType" className="block text-sm font-medium text-gray-700">Discount Type</label>
                        <select
                            id="discountType"
                            value={discountType}
                            onChange={(e) => setDiscountType(e.target.value as 'percentage' | 'fixed')}
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-gold focus:border-brand-gold"
                        >
                            <option value="percentage">Percentage (%)</option>
                            <option value="fixed">Fixed Amount ($)</option>
                        </select>
                    </div>
                    <div>
                        <label htmlFor="discountValue" className="block text-sm font-medium text-gray-700">Discount Value</label>
                        <input
                            type="number"
                            id="discountValue"
                            value={discountValue}
                            onChange={(e) => setDiscountValue(e.target.value)}
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-gold focus:border-brand-gold"
                            required
                            min="0"
                            step="0.01"
                        />
                    </div>
                    <div>
                        <label htmlFor="expiryDate" className="block text-sm font-medium text-gray-700">Expiry Date (Optional)</label>
                        <input
                            type="date"
                            id="expiryDate"
                            value={expiryDate}
                            onChange={(e) => setExpiryDate(e.target.value)}
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-gold focus:border-brand-gold"
                        />
                    </div>
                    <div className="flex justify-end space-x-4 pt-4">
                        <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
                        <Button type="submit">Save Coupon</Button>
                    </div>
                </form>
            </div>
        </div>
    );
};

interface ConfirmationModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    title: string;
    message: string;
}

const ConfirmationModal: React.FC<ConfirmationModalProps> = ({ isOpen, onClose, onConfirm, title, message }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center">
            <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-2xl font-bold text-brand-dark">{title}</h2>
                    <button onClick={onClose}><XIcon className="w-6 h-6" /></button>
                </div>
                <p className="text-gray-600 mb-6">{message}</p>
                <div className="flex justify-end space-x-4">
                    <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
                    <Button type="button" onClick={onConfirm} className="bg-red-600 hover:bg-red-700 focus:ring-red-500">Delete</Button>
                </div>
            </div>
        </div>
    );
};

const AdminCouponsPage: React.FC = () => {
    const [coupons, setCoupons] = useState<Coupon[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentCoupon, setCurrentCoupon] = useState<Coupon | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
    const [couponToDelete, setCouponToDelete] = useState<number | null>(null);
    const [sortConfig, setSortConfig] = useState<SortConfig>(null);

    useEffect(() => {
        const fetchCoupons = async () => {
            setIsLoading(true);
            const data = await getMockCoupons();
            setCoupons(data);
            setIsLoading(false);
        }
        fetchCoupons();
    }, []);

    const sortedAndFilteredCoupons = useMemo(() => {
        let sortableItems = [...coupons].filter(coupon =>
            coupon.code.toLowerCase().includes(searchTerm.toLowerCase())
        );

        if (sortConfig !== null) {
            sortableItems.sort((a, b) => {
                const aValue = a[sortConfig.key];
                const bValue = b[sortConfig.key];

                if (sortConfig.key === 'expiryDate') {
                    const aDate = aValue as string | undefined;
                    const bDate = bValue as string | undefined;
                    if (!aDate && !bDate) return 0;
                    if (!aDate) return 1;
                    if (!bDate) return -1;
                }
                
                if (aValue < bValue) {
                    return sortConfig.direction === 'ascending' ? -1 : 1;
                }
                if (aValue > bValue) {
                    return sortConfig.direction === 'ascending' ? 1 : -1;
                }
                return 0;
            });
        }

        return sortableItems;
    }, [coupons, searchTerm, sortConfig]);

    const handleSort = (key: keyof Coupon) => {
        let direction: 'ascending' | 'descending' = 'ascending';
        if (sortConfig && sortConfig.key === key && sortConfig.direction === 'ascending') {
            direction = 'descending';
        }
        setSortConfig({ key, direction });
    };

    const handleAdd = () => {
        setCurrentCoupon(null);
        setIsModalOpen(true);
    };

    const handleEdit = (coupon: Coupon) => {
        setCurrentCoupon(coupon);
        setIsModalOpen(true);
    };

    const handleDelete = (id: number) => {
        setCouponToDelete(id);
        setIsConfirmModalOpen(true);
    };

    const confirmDelete = () => {
        if (couponToDelete !== null) {
            setCoupons(coupons.filter(c => c.id !== couponToDelete));
            setIsConfirmModalOpen(false);
            setCouponToDelete(null);
        }
    };
    
    const handleSave = (couponData: Omit<Coupon, 'id' | 'usageCount'> & { id?: number }) => {
        if (couponData.id) {
            setCoupons(coupons.map(c => c.id === couponData.id ? { ...c, ...couponData, id: c.id } : c));
        } else {
            const newCoupon: Coupon = {
                id: Date.now(),
                ...couponData,
                discountValue: Number(couponData.discountValue),
                usageCount: 0,
            };
            setCoupons([...coupons, newCoupon]);
        }
        setIsModalOpen(false);
    };

    const getSortIndicator = (key: keyof Coupon) => {
        if (!sortConfig || sortConfig.key !== key) {
            return null;
        }
        return sortConfig.direction === 'ascending' ? ' ▲' : ' ▼';
    };


    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-brand-dark">Manage Coupons</h1>
                <Button onClick={handleAdd}>Add Coupon</Button>
            </div>

            <div className="mb-4">
                <input
                    type="text"
                    placeholder="Search by code..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full max-w-xs px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-gold focus:border-brand-gold"
                />
            </div>

            <div className="bg-white shadow-md rounded-lg overflow-x-auto">
                <table className="w-full text-sm text-left text-gray-500">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                        <tr>
                            <th scope="col" className="px-6 py-3">
                                <button onClick={() => handleSort('code')} className="font-bold w-full text-left">Code{getSortIndicator('code')}</button>
                            </th>
                            <th scope="col" className="px-6 py-3">
                                <button onClick={() => handleSort('discountType')} className="font-bold w-full text-left">Type{getSortIndicator('discountType')}</button>
                            </th>
                            <th scope="col" className="px-6 py-3">
                                <button onClick={() => handleSort('discountValue')} className="font-bold w-full text-left">Value{getSortIndicator('discountValue')}</button>
                            </th>
                             <th scope="col" className="px-6 py-3">
                                <button onClick={() => handleSort('usageCount')} className="font-bold w-full text-left">Usage Count{getSortIndicator('usageCount')}</button>
                            </th>
                            <th scope="col" className="px-6 py-3">
                                <button onClick={() => handleSort('expiryDate')} className="font-bold w-full text-left">Expiry Date{getSortIndicator('expiryDate')}</button>
                            </th>
                            <th scope="col" className="px-6 py-3">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {isLoading ? (
                            <tr><td colSpan={6} className="text-center p-4">Loading...</td></tr>
                        ) : sortedAndFilteredCoupons.length > 0 ? (
                            sortedAndFilteredCoupons.map(coupon => (
                                <tr key={coupon.id} className="bg-white border-b hover:bg-gray-50">
                                    <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">{coupon.code}</td>
                                    <td className="px-6 py-4 capitalize">{coupon.discountType}</td>
                                    <td className="px-6 py-4">
                                        {coupon.discountType === 'percentage' ? `${coupon.discountValue}%` : `$${coupon.discountValue.toFixed(2)}`}
                                    </td>
                                    <td className="px-6 py-4">{coupon.usageCount}</td>
                                    <td className="px-6 py-4">{coupon.expiryDate || 'No Expiry'}</td>
                                    <td className="px-6 py-4 space-x-4">
                                        <button onClick={() => handleEdit(coupon)} className="font-medium text-blue-600 hover:underline">Edit</button>
                                        <button onClick={() => handleDelete(coupon.id)} className="font-medium text-red-600 hover:underline">Delete</button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                             <tr><td colSpan={6} className="text-center p-8 text-gray-500">No coupons found. Try adjusting your search.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>
            {isModalOpen && <CouponModal coupon={currentCoupon} onSave={handleSave} onClose={() => setIsModalOpen(false)} />}
            <ConfirmationModal 
                isOpen={isConfirmModalOpen}
                onClose={() => setIsConfirmModalOpen(false)}
                onConfirm={confirmDelete}
                title="Confirm Deletion"
                message="Are you sure you want to delete this coupon? This action cannot be undone."
            />
        </div>
    );
};

export default AdminCouponsPage;