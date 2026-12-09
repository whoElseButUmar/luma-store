import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Product } from '@/features/products/types';
import { useCart } from '@/features/cart/cart-context';
import { formatPrice, cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const { isInWishlist, toggleWishlist } = useCart();
  const isFavorite = isInWishlist(product.id);

  return (
    <article className="group">
      <div className="relative overflow-hidden rounded-[20px] bg-[#f6f5f3]">
        <Link to={`/product/${product.id}`} className="block aspect-[4/5] overflow-hidden">
          <img
            src={product.imageUrl}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        </Link>

        {product.tag ? (
          <div className="absolute left-4 top-4">
            <Badge>{product.tag}</Badge>
          </div>
        ) : null}

        <button
          type="button"
          aria-label={isFavorite ? 'Remove from wishlist' : 'Add to wishlist'}
          className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#111111] shadow-sm transition-transform duration-200 hover:scale-105"
          onClick={() => {
            toggleWishlist(product.id);
          }}
        >
          <Heart
            className={cn('h-[18px] w-[18px]', isFavorite ? 'fill-[#111111]' : 'fill-transparent')}
          />
        </button>
      </div>

      <div className="pt-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <Link
              to={`/product/${product.id}`}
              className="text-[15px] font-medium text-[#111111] transition-colors hover:text-[#555555]"
            >
              {product.name}
            </Link>
            <p className="mt-1 text-sm capitalize text-[#777777]">{product.category}</p>
          </div>
          <div className="text-right">
            <p className="text-[15px] font-medium text-[#111111]">
              {formatPrice(product.priceInCents)}
            </p>
            {product.originalPriceInCents ? (
              <p className="mt-1 text-sm text-[#999999] line-through">
                {formatPrice(product.originalPriceInCents)}
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}
