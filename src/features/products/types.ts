import { z } from 'zod';

export const productCategorySchema = z.enum([
  'dresses',
  'tops',
  'outerwear',
  'shoes',
  'bags',
  'accessories',
]);

export type ProductCategory = z.infer<typeof productCategorySchema>;

export const productSchema = z.object({
  id: z.string().min(1).describe('The unique identifier for the product.'),
  name: z.string().min(1).describe('The product name shown to shoppers.'),
  category: productCategorySchema.describe('The product category used for filtering and navigation.'),
  priceInCents: z.number().int().positive().describe('The product price in cents to avoid rounding mistakes.'),
  originalPriceInCents: z
    .number()
    .int()
    .positive()
    .optional()
    .describe('The previous price in cents when the product is on sale.'),
  description: z.string().min(1).describe('A short description that explains the product.'),
  details: z.array(z.string().min(1)).describe('Specific details such as material, fit, or care.'),
  imageUrl: z.string().url().describe('The main image URL for the product.'),
  gallery: z.array(z.string().url()).describe('Additional image URLs shown on the product page.'),
  colors: z.array(z.string().min(1)).describe('Available color names for the product.'),
  sizes: z.array(z.string().min(1)).describe('Available size labels for the product.'),
  tag: z.string().min(1).optional().describe('A small label like New or Best Seller.'),
  rating: z.number().min(0).max(5).describe('The average customer rating from 0 to 5.'),
  reviewCount: z.number().int().nonnegative().describe('The number of customer reviews.'),
  inStock: z.boolean().describe('Whether the product can be purchased right now.'),
});

export type Product = z.infer<typeof productSchema>;

export const cartItemSchema = z.object({
  lineId: z.string().min(1).describe('A unique identifier for this cart line.'),
  productId: z.string().min(1).describe('The identifier of the product in the cart.'),
  quantity: z.number().int().positive().describe('How many units of this product the shopper wants.'),
  selectedSize: z.string().min(1).describe('The size chosen by the shopper.'),
  selectedColor: z.string().min(1).describe('The color chosen by the shopper.'),
});

export type CartItem = z.infer<typeof cartItemSchema>;

export const orderSchema = z.object({
  id: z.string().min(1).describe('The unique order identifier.'),
  createdAt: z.string().min(1).describe('The ISO date when the order was placed.'),
  email: z.string().email().describe('The customer email address for the order.'),
  totalInCents: z.number().int().nonnegative().describe('The total order amount in cents.'),
  itemCount: z.number().int().positive().describe('The total number of items in the order.'),
});

export type Order = z.infer<typeof orderSchema>;
