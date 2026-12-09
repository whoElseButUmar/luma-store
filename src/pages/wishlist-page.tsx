import { Link } from 'react-router-dom';
import { useCart } from '@/features/cart/cart-context';
import { products } from '@/features/products/catalog';
import { ProductCard } from '@/components/product/product-card';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/features/language/language-context';

export function WishlistPage() {
  const { t } = useLanguage();
  const { wishlistIds } = useCart();
  const wishlistProducts = products.filter((product) => {
    return wishlistIds.includes(product.id);
  });

  return (
    <div className="pb-20 md:pb-28">
      <section className="border-b border-black/5 bg-[#faf9f7]">
        <div className="container-page py-14 md:py-20">
          <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#666666]">
            Wishlist
          </p>
          <h1 className="mt-4 text-[40px] font-semibold leading-[1.05] tracking-[-0.04em] text-[#111111] sm:text-[56px]">
            Your saved pieces
          </h1>
          <p className="mt-5 max-w-[560px] text-base leading-8 text-[#666666]">
            Keep the things you love in one place and come back when you’re ready.
          </p>
        </div>
      </section>

      <div className="container-page pt-10 md:pt-14">
        {wishlistProducts.length === 0 ? (
          <div className="rounded-[28px] bg-[#faf9f7] px-6 py-16 text-center">
            <p className="text-2xl font-semibold tracking-[-0.02em] text-[#111111]">
              Your wishlist is empty
            </p>
            <p className="mt-3 text-sm leading-7 text-[#666666]">
              Save your favorite pieces and they’ll appear here.
            </p>
            <Button className="mt-8 rounded-full px-8" asChild>
              <Link to="/shop">{t('wishlist.discover')}</Link>
            </Button>
          </div>
        ) : (
          <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 xl:grid-cols-4">
            {wishlistProducts.map((product) => {
              return <ProductCard key={product.id} product={product} />;
            })}
          </div>
        )}
      </div>
    </div>
  );
}
