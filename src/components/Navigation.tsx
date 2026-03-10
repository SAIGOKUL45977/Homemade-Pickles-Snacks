import React from 'react';
import { ShoppingCart, Home, Package, User, LogOut } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';

type NavTab = 'home' | 'orders' | 'profile'| 'admin';

export function Navigation({
  activeTab,
  onTabChange,
  onCheckout,
}: {
  activeTab: NavTab;
  onTabChange: (tab: NavTab) => void;
  onCheckout: () => void;
}) {
  const { session, signOut } = useAuth();
  const { items } = useCart();
  const cartCount = items.length;

  return (
    <nav className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <button onClick={() => onTabChange('home')} className="flex items-center gap-2 font-bold text-xl text-slate-900 hover:text-orange-600 transition">
              <span className="text-2xl">🥒</span>
              HomeMade Pickles & Snacks
            </button>
          </div>

          {session && (
            <div className="flex items-center gap-4">
              <button
                onClick={() => onTabChange('home')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
                  activeTab === 'home'
                    ? 'bg-orange-100 text-orange-600 font-semibold'
                    : 'text-slate-700 hover:text-orange-600'
                }`}
              >
                <Home size={20} />
                Shop
              </button>

              <button
                onClick={() => onTabChange('orders')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
                  activeTab === 'orders'
                    ? 'bg-orange-100 text-orange-600 font-semibold'
                    : 'text-slate-700 hover:text-orange-600'
                }`}
              >
                <Package size={20} />
                Orders
              </button>

              <button
                onClick={() => onTabChange('profile')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
                  activeTab === 'profile'
                    ? 'bg-orange-100 text-orange-600 font-semibold'
                    : 'text-slate-700 hover:text-orange-600'
                }`}
              >
                <User size={20} />
                Profile
              </button>

              <button
                onClick={onCheckout}
                className="relative flex items-center gap-2 bg-orange-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-orange-600 transition"
              >
                <ShoppingCart size={20} />
                Cart
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>

              <button
                onClick={() => signOut()}
                className="flex items-center gap-2 text-slate-700 hover:text-red-600 transition p-2"
                title="Sign Out"
              >
                <LogOut size={20} />
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
