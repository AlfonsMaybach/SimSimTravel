import React from 'react';
import { FaTelegramPlane, FaUser, FaShoppingCart } from 'react-icons/fa';
import { Link } from 'react-router-dom';

export const Header: React.FC = () => {
  return (
    <header className="bg-telegram-card border-b border-telegram-border sticky top-0 z-50 backdrop-blur-lg bg-opacity-95">
      <div className="container mx-auto px-4 py-3 max-w-2xl flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <FaTelegramPlane className="text-telegram-accent text-2xl" />
          <span className="text-xl font-bold text-white">SimSimTravel</span>
        </Link>
        
        <div className="flex items-center gap-4">
          <Link to="/cart" className="relative">
            <FaShoppingCart className="text-xl text-telegram-textSecondary hover:text-white transition-colors" />
            <span className="absolute -top-1 -right-2 bg-telegram-accent text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              3
            </span>
          </Link>
          <Link to="/profile">
            <FaUser className="text-xl text-telegram-textSecondary hover:text-white transition-colors" />
          </Link>
        </div>
      </div>
    </header>
  );
};
