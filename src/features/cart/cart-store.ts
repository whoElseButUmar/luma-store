import { z } from 'zod';
import { cartItemSchema, type CartItem } from '@/features/products/types';
import { readStorageValue, writeStorageValue } from '@/lib/storage';
import { createId } from '@/lib/utils';

export const cartStorageKey = 'luma-cart';

const cartItemsSchema = z.array(cartItemSchema);

export function readCartItems(): CartItem[] {
  const storedValue = readStorageValue(cartStorageKey);
  const parsedValue = cartItemsSchema.safeParse(storedValue);

  if (!parsedValue.success) {
    return [];
  }

  return parsedValue.data;
}

export function writeCartItems(items: CartItem[]): void {
  writeStorageValue(cartStorageKey, items);
}

export function addCartItem(
  currentItems: CartItem[],
  nextItem: {
    productId: string;
    quantity: number;
    selectedSize: string;
    selectedColor: string;
  },
): CartItem[] {
  const existingItem = currentItems.find((item) => {
    return (
      item.productId === nextItem.productId &&
      item.selectedSize === nextItem.selectedSize &&
      item.selectedColor === nextItem.selectedColor
    );
  });

  if (existingItem) {
    return currentItems.map((item) => {
      if (item.lineId !== existingItem.lineId) {
        return item;
      }

      return {
        ...item,
        quantity: item.quantity + nextItem.quantity,
      };
    });
  }

  return [
    ...currentItems,
    {
      lineId: createId(),
      productId: nextItem.productId,
      quantity: nextItem.quantity,
      selectedSize: nextItem.selectedSize,
      selectedColor: nextItem.selectedColor,
    },
  ];
}

export function updateCartItemQuantity(
  currentItems: CartItem[],
  lineId: string,
  quantity: number,
): CartItem[] {
  if (quantity < 1) {
    return currentItems.filter((item) => {
      return item.lineId !== lineId;
    });
  }

  return currentItems.map((item) => {
    if (item.lineId !== lineId) {
      return item;
    }

    return {
      ...item,
      quantity,
    };
  });
}

export function removeCartItem(currentItems: CartItem[], lineId: string): CartItem[] {
  return currentItems.filter((item) => {
    return item.lineId !== lineId;
  });
}
