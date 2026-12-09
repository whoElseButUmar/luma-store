import { Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '@/features/cart/cart-context';
import { products } from '@/features/products/catalog';
import { formatPrice } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/features/language/language-context';

export function CartDrawer() {
  const { t } = useLanguage();
  const {
    cartItems,
    cartSubtotalInCents,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeFromCart,
  } = useCart();

  if (!isCartOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50">
      <button
        type="button"
        className="absolute inset-0 bg-black/35 dark:bg-black/60"
        aria-label={t('nav.closeMenu')}
        onClick={closeCart}
      />
      <aside className="absolute right-0 top-0 flex h-full w-full max-w-[460px] flex-col bg-white shadow-2xl dark:bg-zinc-950 dark:text-zinc-100">
        <div className="flex items-center justify-between border-b border-black/5 px-6 py-5 dark:border-white/10">
          <div>
            <p className="text-lg font-semibold tracking-[-0.02em] text-[#111111] dark:text-zinc-100">{t('cart.yourBag')}</p>
            <p className="mt-1 text-sm text-[#666666] dark:text-zinc-400">
              {cartItems.length === 0
                ? 'Your bag is empty.'
                : `${cartItems.length} ${cartItems.length === 1 ? t('shop.product') : t('shop.products')}`}
            </p>
          </div>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#111111] transition-colors hover:bg-black/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2 dark:text-zinc-100 dark:hover:bg-white/10 dark:focus-visible:ring-zinc-100"
            aria-label={t('nav.closeMenu')}
            onClick={closeCart}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {cartItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-16 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#f7f7f7]">
                <ShoppingBag className="h-7 w-7 text-[#666666]" />
              </div>
              <p className="mt-5 text-lg font-medium text-[#111111]">{t('cart.emptyTitle')}</p>
              <p className="mt-2 max-w-[260px] text-sm leading-6 text-[#666666]">
                Discover something you love and it will show up here.
              </p>
              <Button className="mt-6" onClick={closeCart} asChild>
                <Link to="/shop">{t('cart.continueShopping')}</Link>
              </Button>
            </div>
          ) : (
            <div className="divide-y divide-black/5">
              {cartItems.map((item) => {
                const product = products.find((candidate) => {
                  return candidate.id === item.productId;
                });

                if (!product) {
                  return null;
                }

                return (
                  <div key={item.lineId} className="flex gap-4 py-5">
                    <Link
                      to={`/product/${product.id}`}
                      className="h-28 w-24 flex-shrink-0 overflow-hidden rounded-xl bg-[#f7f7f7]"
                      onClick={closeCart}
                    >
                      <img
                        src={product.imageUrl}
                        alt={product.name}
                        className="h-full w-full object-cover"
                      />
                    </Link>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <Link
                            to={`/product/${product.id}`}
                            className="text-sm font-medium text-[#111111] hover:underline"
                            onClick={closeCart}
                          >
                            {product.name}
                          </Link>
                          <p className="mt-1 text-xs text-[#666666]">
                            {item.selectedColor} / {item.selectedSize}
                          </p>
                        </div>
                        <button
                          type="button"
                          className="text-xs text-[#888888] hover:text-[#111111]"
                          onClick={() => {
                            removeFromCart(item.lineId);
                          }}
                        >
                          Remove
                        </button>
                      </div>
                      <div className="mt-auto flex items-center justify-between pt-4">
                        <div className="inline-flex items-center rounded-full border border-black/15 bg-white p-1">
                          <button
                            type="button"
                            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#111111] transition-colors hover:bg-[#f5f5f5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2"
                            aria-label="Decrease quantity"
                            onClick={() => {
                              updateQuantity(item.lineId, item.quantity - 1);
                            }}
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-8 px-1 text-center text-sm font-medium text-[#111111]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#111111] transition-colors hover:bg-[#f5f5f5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2"
                            aria-label="Increase quantity"
                            onClick={() => {
                              updateQuantity(item.lineId, item.quantity + 1);
                            }}
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <p className="text-sm font-medium text-[#111111]">
                          {formatPrice(product.priceInCents * item.quantity)}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {cartItems.length > 0 ? (
          <div className="border-t border-black/5 px-6 py-5">
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#666666]">{t('cart.subtotal')}</span>
              <span className="text-base font-semibold text-[#111111]">
                {formatPrice(cartSubtotalInCents)}
              </span>
            </div>
            <p className="mt-2 text-xs leading-5 text-[#777777]">
              Shipping is calculated at checkout. You will confirm the order on WhatsApp.
            </p>
            <div className="mt-5 flex flex-col gap-3">
              <Button className="w-full" size="lg" onClick={closeCart} asChild>
                <Link to="/checkout">Confirm on WhatsApp</Link>
              </Button>
              <Button variant="outline" className="w-full" size="lg" onClick={closeCart} asChild>
                <Link to="/cart">{t('nav.viewBag')}</Link>
              </Button>
            </div>
          </div>
        ) : null}
      </aside>
    </div>
  );
}
