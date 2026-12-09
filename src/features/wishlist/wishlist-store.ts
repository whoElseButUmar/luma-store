import { z } from 'zod';
import { readStorageValue, writeStorageValue } from '@/lib/storage';

export const wishlistStorageKey = 'luma-wishlist';

const wishlistSchema = z.array(z.string().min(1));

export function readWishlistIds(): string[] {
  const storedValue = readStorageValue(wishlistStorageKey);
  const parsedValue = wishlistSchema.safeParse(storedValue);

  if (!parsedValue.success) {
    return [];
  }

  return parsedValue.data;
}

export function writeWishlistIds(ids: string[]): void {
  writeStorageValue(wishlistStorageKey, ids);
}

export function toggleWishlistId(currentIds: string[], productId: string): string[] {
  if (currentIds.includes(productId)) {
    return currentIds.filter((id) => {
      return id !== productId;
    });
  }

  return [...currentIds, productId];
}
