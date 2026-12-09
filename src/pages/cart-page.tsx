import { Minus, Plus, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '@/features/cart/cart-context';
import { products } from '@/features/products/catalog';
import { formatPrice } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/features/language/language-context';

export function CartPage() {
  const { t } = useLanguage();
  const { cartItems, cartSubtotalInCents, updateQuantity, removeFromCart } = useCart();
  const shippingInCents = cartSubtotalInCents >= 10000 || cartSubtotalInCents === 0 ? 0 : 1500;
  const totalInCents = cartSubtotalInCents + shippingInCents;

  return (
    <div className="pb-20 md:pb-28">
      <section className="border-b border-black/5 bg-[#faf9f7]">
        <div className="container-page py-14 md:py-20">
          <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#666666]">
            Shopping bag
          </p>
          <h1 className="mt-4 text-[40px] font-semibold leading-[1.05] tracking-[-0.04em] text-[#111111] sm:text-[56px]">
            Your bag
          </h1>
        </div>
      </section>

      <div className="container-page pt-10 md:pt-14">
        {cartItems.length === 0 ? (
          <div className="rounded-[28px] bg-[#faf9f7] px-6 py-16 text-center">
            <p className="text-2xl font-semibold tracking-[-0.02em] text-[#111111]">
              Your bag is empty
            </p>
            <p className="mt-3 text-sm leading-7 text-[#666666]">
              Looks like you haven’t added anything yet.
            </p>
            <Button className="mt-8 rounded-full px-8" asChild>
              <Link to="/shop">{t('cart.continueShopping')}</Link>
            </Button>
          </div>
        ) : (
          <div className="grid gap-10 lg:grid-cols-[1fr_400px] lg:gap-14">
            <div>
              <div className="hidden grid-cols-[1.6fr_0.6fr_0.6fr_0.4fr] gap-6 border-b border-black/5 pb-4 text-sm text-[#666666] md:grid">
                <span>{t('cart.product')}</span>
                <span>{t('cart.price')}</span>
                <span>{t('cart.quantity')}</span>
                <span className="text-right">{t('cart.total')}</span>
              </div>

              <div className="divide-y divide-black/5">
                {cartItems.map((item) => {
                  const product = products.find((candidate) => {
                    return candidate.id === item.productId;
                  });

                  if (!product) {
                    return null;
                  }

                  return (
                    <div
                      key={item.lineId}
                      className="grid gap-5 py-6 md:grid-cols-[1.6fr_0.6fr_0.6fr_0.4fr] md:items-center md:gap-6"
                    >
                      <div className="flex gap-4">
                        <Link
                          to={`/product/${product.id}`}
                          className="h-32 w-28 flex-shrink-0 overflow-hidden rounded-2xl bg-[#f6f5f3]"
                        >
                          <img
                            src={product.imageUrl}
                            alt={product.name}
                            className="h-full w-full object-cover"
                          />
                        </Link>
                        <div className="min-w-0">
                          <Link
                            to={`/product/${product.id}`}
                            className="text-base font-medium text-[#111111] hover:underline"
                          >
                            {product.name}
                          </Link>
                          <p className="mt-2 text-sm text-[#666666]">
                            {t('cart.color')}: {item.selectedColor}
                          </p>
                          <p className="mt-1 text-sm text-[#666666]">{t('cart.size')}: {item.selectedSize}</p>
                          <button
                            type="button"
                            className="mt-4 inline-flex items-center gap-2 text-sm text-[#777777] hover:text-[#111111] md:hidden"
                            onClick={() => {
                              removeFromCart(item.lineId);
                            }}
                          >
                            <Trash2 className="h-4 w-4" />
                            Remove
                          </button>
                        </div>
                      </div>

                      <div className="hidden text-sm text-[#111111] md:block">
                        {formatPrice(product.priceInCents)}
                      </div>

                      <div className="flex items-center justify-between md:justify-start">
                        <div className="inline-flex items-center rounded-full border border-black/15 bg-white p-1">
                          <button
                            type="button"
                            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#111111] transition-colors hover:bg-[#f5f5f5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2"
                            aria-label={t('product.quantity') + ' -'}
                            onClick={() => {
                              updateQuantity(item.lineId, item.quantity - 1);
                            }}
                          >
                            <Minus className="h-4 w-4" />
                          </button>
                          <span className="min-w-8 px-2 text-center text-sm font-medium text-[#111111]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#111111] transition-colors hover:bg-[#f5f5f5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2"
                            aria-label={t('product.quantity') + ' +'}
                            onClick={() => {
                              updateQuantity(item.lineId, item.quantity + 1);
                            }}
                          >
                            <Plus className="h-4 w-4" />
                          </button>
                        </div>
                        <button
                          type="button"
                          className="hidden text-sm text-[#777777] underline underline-offset-4 hover:text-[#111111] md:ml-4 md:inline"
                          onClick={() => {
                            removeFromCart(item.lineId);
                          }}
                        >
                          Remove
                        </button>
                      </div>

                      <div className="flex items-center justify-between md:block md:text-right">
                        <span className="text-sm text-[#666666] md:hidden">{t('cart.total')}</span>
                        <span className="text-sm font-medium text-[#111111]">
                          {formatPrice(product.priceInCents * item.quantity)}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="rounded-[28px] bg-[#faf9f7] p-6 sm:p-8">
                <h2 className="text-xl font-semibold tracking-[-0.02em] text-[#111111]">
                  {t('cart.orderSummary')}
                </h2>
                <div className="mt-6 space-y-4 border-b border-black/5 pb-6">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#666666]">{t('cart.subtotal')}</span>
                    <span className="text-[#111111]">{formatPrice(cartSubtotalInCents)}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#666666]">{t('cart.shipping')}</span>
                    <span className="text-[#111111]">
                      {shippingInCents === 0 ? t('cart.free') : formatPrice(shippingInCents)}
                    </span>
                  </div>
                  <p className="text-xs leading-5 text-[#777777]">
                    {cartSubtotalInCents >= 10000
                      ? t('cart.freeShippingQualified')
                      : t('cart.freeShippingHint')}
                  </p>
                </div>
                <div className="mt-6 flex items-center justify-between">
                  <span className="text-base font-medium text-[#111111]">{t('cart.total')}</span>
                  <span className="text-xl font-semibold text-[#111111]">
                    {formatPrice(totalInCents)}
                  </span>
                </div>
                <Button className="mt-8 w-full rounded-full" size="lg" asChild>
                  <Link to="/checkout">{t('checkout.whatsapp')}</Link>
                </Button>
                <Link
                  to="/shop"
                  className="mt-4 block text-center text-sm text-[#666666] underline underline-offset-4 hover:text-[#111111]"
                >
                  Continue shopping
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
