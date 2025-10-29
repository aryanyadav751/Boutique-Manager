
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-beige text-brand-dark">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-display tracking-widest">BB'S Boutique</h3>
            <p className="mt-4 text-sm">Elegant fashion for the modern individual.</p>
          </div>
          <div>
            <h4 className="font-semibold uppercase tracking-wider">Shop</h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li><a href="#/products" className="hover:text-brand-gold transition-colors">New Arrivals</a></li>
              <li><a href="#/products" className="hover:text-brand-gold transition-colors">Dresses</a></li>
              <li><a href="#/products" className="hover:text-brand-gold transition-colors">Tops</a></li>
              <li><a href="#/products" className="hover:text-brand-gold transition-colors">Accessories</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold uppercase tracking-wider">About</h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li><a href="#" className="hover:text-brand-gold transition-colors">Our Story</a></li>
              <li><a href="#" className="hover:text-brand-gold transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-brand-gold transition-colors">FAQs</a></li>
              <li><a href="#/track-order" className="hover:text-brand-gold transition-colors">Track Order</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold uppercase tracking-wider">Stay Connected</h4>
            <p className="mt-4 text-sm">Sign up for our newsletter to get the latest updates.</p>
            <form className="mt-4 flex">
              <input type="email" placeholder="Your email" className="w-full px-3 py-2 border border-brand-dark/20 focus:ring-brand-gold focus:border-brand-gold transition" />
              <button type="submit" className="bg-brand-dark text-white px-4 hover:bg-brand-gold transition-colors">
                ›
              </button>
            </form>
          </div>
        </div>
        <div className="mt-12 border-t border-brand-dark/20 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} BB'S Boutique. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
