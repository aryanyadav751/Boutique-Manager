
import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useAppContext } from '../../contexts/AppContext';

const AdminSidebar: React.FC = () => {
    const { logout } = useAppContext();
    const linkClass = "flex items-center px-4 py-3 text-gray-700 rounded-lg hover:bg-brand-pink transition-colors";
    const activeLinkClass = "bg-brand-pink font-semibold text-brand-dark";

    return (
        <aside className="w-64 bg-brand-beige border-r border-gray-200 flex-shrink-0 flex flex-col">
            <div className="h-20 flex items-center justify-center border-b">
                <Link to="/admin" className="text-2xl font-display text-brand-dark tracking-widest">
                    BB'S - Admin
                </Link>
            </div>
            <nav className="flex-grow p-4 space-y-2">
                <NavLink to="/admin/dashboard" className={({ isActive }) => `${linkClass} ${isActive ? activeLinkClass : ''}`}>Dashboard</NavLink>
                <NavLink to="/admin/products" className={({ isActive }) => `${linkClass} ${isActive ? activeLinkClass : ''}`}>Products</NavLink>
                <NavLink to="/admin/orders" className={({ isActive }) => `${linkClass} ${isActive ? activeLinkClass : ''}`}>Orders</NavLink>
                <NavLink to="/admin/coupons" className={({ isActive }) => `${linkClass} ${isActive ? activeLinkClass : ''}`}>Coupons</NavLink>
            </nav>
            <div className="p-4 border-t">
                <Link to="/" className="text-sm text-center block w-full mb-2 hover:text-brand-gold">View Store</Link>
                <button onClick={logout} className="w-full text-center px-4 py-2 bg-brand-dark text-white rounded-lg hover:bg-brand-gold transition-colors">Logout</button>
            </div>
        </aside>
    );
};


const AdminLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="flex h-screen bg-gray-50">
      <AdminSidebar />
      <main className="flex-1 overflow-y-auto">
        <div className="p-8">
            {children}
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
