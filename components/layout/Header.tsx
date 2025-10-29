
import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAppContext } from '../../contexts/AppContext';
import { ShoppingBagIcon, UserIcon, MenuIcon, XIcon } from '../Icons';

const Header: React.FC = () => {
  const { cartCount, user, isAdmin } = useAppContext();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `relative text-sm uppercase tracking-wider transition-colors duration-300 after:content-[''] after:absolute after:left-0 after:bottom-[-2px] after:h-[1px] after:w-0 after:bg-brand-gold after:transition-all after:duration-300 hover:after:w-full ${
      isActive ? 'text-brand-gold after:w-full' : 'text-brand-dark'
    }`;

  const navLinks = (
    <>
      <NavLink to="/" className={navLinkClass}>Home</NavLink>
      <NavLink to="/products" className={navLinkClass}>Shop All</NavLink>
      {isAdmin && <NavLink to="/admin" className={navLinkClass}>Admin</NavLink>}
    </>
  );

  return (
    <header className="sticky top-0 z-50 bg-brand-ivory/80 backdrop-blur-md shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="text-2xl font-display text-brand-dark tracking-widest">
              BB'S Boutique
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex md:items-center md:space-x-8">
            {navLinks}
          </nav>

          {/* Icons */}
          <div className="flex items-center space-x-4">
            <Link to={user ? (isAdmin ? '/admin' : '/login') : '/login'} className="text-brand-dark hover:text-brand-gold transition-colors">
              <UserIcon className="h-6 w-6" />
            </Link>
            <Link to="/cart" className="relative text-brand-dark hover:text-brand-gold transition-colors">
              <ShoppingBagIcon className="h-6 w-6" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-brand-pink text-xs font-semibold text-brand-dark">
                  {cartCount}
                </span>
              )}
            </Link>
            <button
              className="md:hidden text-brand-dark"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <XIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-brand-ivory">
          <nav className="flex flex-col items-center space-y-4 py-4">
            {navLinks}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
