import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Check, Heart, Minus, Plus, RotateCcw, ShieldCheck, Truck } from 'lucide-react';
import { products } from '@/features/products/catalog';
import { useCart } from '@/features/cart/cart-context';
import { formatPrice, cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { ProductCard } from '@/components/product/product-card';
import { useLanguage } from '@/features/language/language-context';

export function ProductPage() {
  const { t } = useLanguage();
  const { productId } = useParams();
  const { addToCart, toggleWishlist, isInWishlist } = useCart();

  const product = useMemo(() => {
    return products.find((item) => {
      return item.id === productId;
    });
  }, [productId]);

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [sizeError, setSizeError] = useState('');

  if (!product) {
    return (
      <div className="container-page py-24 text-center">
        <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#666666]">
          Product not found
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-[#111111]">
          This product doesn’t exist.
        </h1>
        <p className="mt-4 text-base text-[#666666]">
          The item may have been removed or the link may be incorrect.
        </p>
        <Button className="mt-8 rounded-full px-8" asChild>
          <Link to="/shop">{t('product.backToShop')}</Link>
        </Button>
      </div>
    );
  }

  const activeColor = selectedColor || product.colors[0] || '';
  const activeSize = selectedSize;
  const isFavorite = isInWishlist(product.id);
  const gallery = product.gallery.length > 0 ? product.gallery : [product.imageUrl];

  const relatedProducts = products
    .filter((item) => {
      return item.category === product.category && item.id !== product.id;
    })
    .slice(0, 4);

  function handleAddToCart() {
    if (!activeSize) {
      setSizeError('Please select a size.');
      return;
    }

    if (!product) {
      return;
    }

    setSizeError('');
    addToCart({
      productId: product.id,
      quantity,
      selectedSize: activeSize,
      selectedColor: activeColor,
    });
  }

  return (
    <div className="pb-20 md:pb-28">
      <div className="container-page py-6">
        <nav className="flex flex-wrap items-center gap-2 text-sm text-[#777777]">
          <Link to="/" className="hover:text-[#111111]">
            Home
          </Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-[#111111]">
            Shop
          </Link>
          <span>/</span>
          <Link
            to={`/shop?category=${product.category}`}
            className="capitalize hover:text-[#111111]"
          >
            {product.category}
          </Link>
          <span>/</span>
          <span className="text-[#111111]">{product.name}</span>
        </nav>
      </div>

      <div className="container-page grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <div className="overflow-hidden rounded-[28px] bg-[#f6f5f3]">
            <div className="aspect-[4/5]">
              <img
                src={gallery[selectedImage] ?? product.imageUrl}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          {gallery.length > 1 ? (
            <div className="mt-4 grid grid-cols-4 gap-4">
              {gallery.map((imageUrl, index) => {
                return (
                  <button
                    key={imageUrl}
                    type="button"
                    onClick={() => {
                      setSelectedImage(index);
                    }}
                    className={cn(
                      'overflow-hidden rounded-2xl bg-[#f6f5f3] ring-offset-2 transition-all',
                      selectedImage === index
                        ? 'ring-2 ring-[#111111]'
                        : 'opacity-70 hover:opacity-100',
                    )}
                    aria-label={`View image ${index + 1}`}
                  >
                    <div className="aspect-[4/5]">
                      <img
                        src={imageUrl}
                        alt=""
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          ) : null}
        </div>

        <div className="lg:py-4">
          <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#666666]">
            {product.category}
          </p>
          <h1 className="mt-4 text-[36px] font-semibold leading-[1.1] tracking-[-0.035em] text-[#111111] sm:text-[48px]">
            {product.name}
          </h1>

          <div className="mt-5 flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-3">
              <p className="text-2xl font-medium text-[#111111]">
                {formatPrice(product.priceInCents)}
              </p>
              {product.originalPriceInCents ? (
                <p className="text-lg text-[#999999] line-through">
                  {formatPrice(product.originalPriceInCents)}
                </p>
              ) : null}
            </div>
            <div className="h-4 w-px bg-black/10" />
            <p className="text-sm text-[#666666]">
              ★ {product.rating.toFixed(1)}{' '}
              <span className="text-[#888888]">({product.reviewCount} {t('product.reviews')})</span>
            </p>
          </div>

          <p className="mt-8 max-w-[560px] text-base leading-8 text-[#666666]">
            {product.description}
          </p>

          <div className="mt-10 space-y-8">
            <div>
              <div className="flex items-center justify-between gap-4">
                <p className="text-sm font-medium text-[#111111]">
                  {t('product.color')}: <span className="font-normal text-[#666666]">{activeColor}</span>
                </p>
              </div>
              <div className="mt-3 flex flex-wrap gap-3">
                {product.colors.map((color) => {
                  const isSelected = activeColor === color;

                  return (
                    <button
                      key={color}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => {
                        setSelectedColor(color);
                      }}
                      className={cn(
                        'inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2',
                        isSelected
                          ? 'border-[#111111] bg-[#111111] text-white shadow-sm'
                          : 'border-black/15 bg-white text-[#333333] hover:border-[#111111] hover:text-[#111111]',
                      )}
                    >
                      <span
                        className={cn(
                          'inline-block h-2.5 w-2.5 rounded-full border',
                          isSelected ? 'border-white bg-white' : 'border-black/20 bg-transparent',
                        )}
                        aria-hidden="true"
                      />
                      {color}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between gap-4">
                <p className="text-sm font-medium text-[#111111]">{t('product.size')}</p>
                <Link to="/faq" className="text-sm text-[#666666] underline underline-offset-4">
                  Size guide
                </Link>
              </div>
              <div className="mt-3 flex flex-wrap gap-3">
                {product.sizes.map((size) => {
                  const isSelected = activeSize === size;

                  return (
                    <button
                      key={size}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => {
                        setSelectedSize(size);
                        setSizeError('');
                      }}
                      className={cn(
                        'min-w-[56px] rounded-full border px-4 py-2.5 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2',
                        isSelected
                          ? 'border-[#111111] bg-[#111111] text-white shadow-sm'
                          : 'border-black/15 bg-white text-[#333333] hover:border-[#111111] hover:text-[#111111]',
                      )}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
              {sizeError ? <p className="mt-3 text-sm font-medium text-[#c24141]">{sizeError}</p> : null}
            </div>

            <div>
              <p className="text-sm font-medium text-[#111111]">{t('product.quantity')}</p>
              <div className="mt-3 inline-flex items-center rounded-full border border-black/15 bg-white p-1">
                <button
                  type="button"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#111111] transition-colors hover:bg-[#f5f5f5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2 disabled:opacity-40"
                  aria-label="Decrease quantity"
                  disabled={quantity <= 1}
                  onClick={() => {
                    setQuantity((currentQuantity) => {
                      return Math.max(1, currentQuantity - 1);
                    });
                  }}
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="min-w-10 px-2 text-center text-sm font-medium text-[#111111]" aria-live="polite">{quantity}</span>
                <button
                  type="button"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#111111] transition-colors hover:bg-[#f5f5f5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2"
                  aria-label="Increase quantity"
                  onClick={() => {
                    setQuantity((currentQuantity) => {
                      return currentQuantity + 1;
                    });
                  }}
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button size="lg" className="flex-1 rounded-full" onClick={handleAddToCart}>
              Add to bag
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="rounded-full px-5"
              aria-label={isFavorite ? 'Remove from wishlist' : 'Add to wishlist'}
              onClick={() => {
                toggleWishlist(product.id);
              }}
            >
              <Heart className={cn('h-4 w-4', isFavorite ? 'fill-[#111111]' : '')} />
              <span className="sm:hidden">{isFavorite ? 'Saved' : 'Save'}</span>
            </Button>
          </div>

          <div className="mt-10 space-y-4 border-t border-black/5 pt-8">
            <div className="flex gap-3">
              <Truck className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#111111]" />
              <div>
                <p className="text-sm font-medium text-[#111111]">{t('product.freeShipping')}</p>
                <p className="mt-1 text-sm text-[#666666]">{t('product.freeShippingText')}</p>
              </div>
            </div>
            <div className="flex gap-3">
              <RotateCcw className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#111111]" />
              <div>
                <p className="text-sm font-medium text-[#111111]">{t('product.easyReturns')}</p>
                <p className="mt-1 text-sm text-[#666666]">{t('product.easyReturnsText')}</p>
              </div>
            </div>
            <div className="flex gap-3">
              <ShieldCheck className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#111111]" />
              <div>
                <p className="text-sm font-medium text-[#111111]">Confirm on WhatsApp</p>
                <p className="mt-1 text-sm text-[#666666]">No online payment here. You place the order and confirm it with us on WhatsApp.</p>
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-black/5 pt-8">
            <p className="text-sm font-semibold text-[#111111]">{t('product.details')}</p>
            <ul className="mt-4 space-y-3">
              {product.details.map((detail) => {
                return (
                  <li key={detail} className="flex items-start gap-3 text-sm text-[#666666]">
                    <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#111111]" />
                    <span>{detail}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>

      {relatedProducts.length > 0 ? (
        <section className="container-page mt-20 md:mt-28">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#666666]">
                You may also like
              </p>
              <h2 className="mt-4 text-[32px] font-semibold tracking-[-0.03em] text-[#111111]">
                More from this collection
              </h2>
            </div>
            <Link
              to={`/shop?category=${product.category}`}
              className="hidden text-sm font-medium text-[#111111] underline decoration-black/20 underline-offset-8 hover:decoration-black/60 sm:inline-flex"
            >
              View all
            </Link>
          </div>
          <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 xl:grid-cols-4">
            {relatedProducts.map((relatedProduct) => {
              return <ProductCard key={relatedProduct.id} product={relatedProduct} />;
            })}
          </div>
        </section>
      ) : null}
    </div>
  );
}
