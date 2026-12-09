import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { CartItem } from '@/features/products/types';
import { products } from '@/features/products/catalog';
import {
  addCartItem,
  readCartItems,
  removeCartItem,
  updateCartItemQuantity,
  writeCartItems,
} from '@/features/cart/cart-store';
import {
  readWishlistIds,
  toggleWishlistId,
  writeWishlistIds,
} from '@/features/wishlist/wishlist-store';

type CartContextValue = {
  cartItems: CartItem[];
  wishlistIds: string[];
  cartCount: number;
  cartSubtotalInCents: number;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (item: {
    productId: string;
    quantity: number;
    selectedSize: string;
    selectedColor: string;
  }) => void;
  updateQuantity: (lineId: string, quantity: number) => void;
  removeFromCart: (lineId: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
};

const CartContext = createContext<CartContextValue | undefined>(undefined);

function getProductPrice(productId: string): number {
  const product = products.find((item) => {
    return item.id === productId;
  });

  if (!product) {
    return 0;
  }

  return product.priceInCents;
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    return readCartItems();
  });
  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    return readWishlistIds();
  });
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    writeCartItems(cartItems);
  }, [cartItems]);

  useEffect(() => {
    writeWishlistIds(wishlistIds);
  }, [wishlistIds]);

  const value = useMemo<CartContextValue>(() => {
    const cartCount = cartItems.reduce((total, item) => {
      return total + item.quantity;
    }, 0);

    const cartSubtotalInCents = cartItems.reduce((total, item) => {
      return total + getProductPrice(item.productId) * item.quantity;
    }, 0);

    return {
      cartItems,
      wishlistIds,
      cartCount,
      cartSubtotalInCents,
      isCartOpen,
      openCart: () => {
        setIsCartOpen(true);
      },
      closeCart: () => {
        setIsCartOpen(false);
      },
      addToCart: (item) => {
        setCartItems((currentItems) => {
          return addCartItem(currentItems, item);
        });
        setIsCartOpen(true);
      },
      updateQuantity: (lineId, quantity) => {
        setCartItems((currentItems) => {
          return updateCartItemQuantity(currentItems, lineId, quantity);
        });
      },
      removeFromCart: (lineId) => {
        setCartItems((currentItems) => {
          return removeCartItem(currentItems, lineId);
        });
      },
      clearCart: () => {
        setCartItems([]);
      },
      toggleWishlist: (productId) => {
        setWishlistIds((currentIds) => {
          return toggleWishlistId(currentIds, productId);
        });
      },
      isInWishlist: (productId) => {
        return wishlistIds.includes(productId);
      },
    };
  }, [cartItems, isCartOpen, wishlistIds]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error('useCart must be used inside CartProvider.');
  }

  return context;
}
