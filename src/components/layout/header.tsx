import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { useCart } from '@/features/cart/cart-context';
import { cn } from '@/lib/utils';

const navigationItems = [
  { label: 'New In', to: '/shop?tag=new' },
  { label: 'Shop', to: '/shop' },
  { label: 'Dresses', to: '/shop?category=dresses' },
  { label: 'Shoes', to: '/shop?category=shoes' },
  { label: 'Bags', to: '/shop?category=bags' },
  { label: 'About', to: '/about' },
];

export function Header() {
  const { cartCount, wishlistIds, openCart } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-white/95 backdrop-blur">
      <div className="container-page">
        <div className="flex h-[72px] items-center justify-between gap-4">
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full hover:bg-black/5 lg:hidden"
            aria-label="Open menu"
            onClick={() => {
              setIsMobileMenuOpen(true);
            }}
          >
            <Menu className="h-5 w-5" />
          </button>

          <Link to="/" className="flex items-center gap-2">
            <span className="text-[28px] font-semibold tracking-[-0.04em] text-[#111111]">
              LUMA
            </span>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex">
            {navigationItems.map((item) => {
              return (
                <NavLink
                  key={item.label}
                  to={item.to}
                  className={({ isActive }) => {
                    return cn(
                      'text-[13px] font-medium tracking-[0.02em] text-[#444444] transition-colors hover:text-[#111111]',
                      isActive && item.to === '/about' ? 'text-[#111111]' : '',
                    );
                  }}
                >
                  {item.label}
                </NavLink>
              );
            })}
          </nav>

          <div className="flex items-center gap-1 sm:gap-2">
            <Link
              to="/shop"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full hover:bg-black/5"
              aria-label="Search products"
            >
              <Search className="h-5 w-5" />
            </Link>

            <Link
              to="/wishlist"
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-full hover:bg-black/5"
              aria-label="Wishlist"
            >
              <Heart className="h-5 w-5" />
              {wishlistIds.length > 0 ? (
                <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#111111] px-1 text-[10px] font-medium text-white">
                  {wishlistIds.length}
                </span>
              ) : null}
            </Link>

            <button
              type="button"
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-full hover:bg-black/5"
              aria-label="Open cart"
              onClick={openCart}
            >
              <ShoppingBag className="h-5 w-5" />
              {cartCount > 0 ? (
                <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#111111] px-1 text-[10px] font-medium text-white">
                  {cartCount}
                </span>
              ) : null}
            </button>
          </div>
        </div>
      </div>

      {isMobileMenuOpen ? (
        <div className="fixed inset-0 z-50 bg-white lg:hidden">
          <div className="container-page flex h-[72px] items-center justify-between">
            <span className="text-[28px] font-semibold tracking-[-0.04em] text-[#111111]">
              LUMA
            </span>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full hover:bg-black/5"
              aria-label="Close menu"
              onClick={() => {
                setIsMobileMenuOpen(false);
              }}
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <nav className="container-page flex flex-col gap-2 py-8">
            {navigationItems.map((item) => {
              return (
                <Link
                  key={item.label}
                  to={item.to}
                  className="border-b border-black/5 py-4 text-lg font-medium text-[#111111]"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                  }}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
