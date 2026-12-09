import { z } from 'zod';
import { orderSchema, type Order } from '@/features/products/types';
import { readStorageValue, writeStorageValue } from '@/lib/storage';

export const ordersStorageKey = 'luma-orders';

const ordersSchema = z.array(orderSchema);

export function readOrders(): Order[] {
  const storedValue = readStorageValue(ordersStorageKey);
  const parsedValue = ordersSchema.safeParse(storedValue);

  if (!parsedValue.success) {
    return [];
  }

  return parsedValue.data;
}

export function saveOrder(order: Order): Order[] {
  const currentOrders = readOrders();
  const nextOrders = [order, ...currentOrders];

  writeStorageValue(ordersStorageKey, nextOrders);

  return nextOrders;
}
