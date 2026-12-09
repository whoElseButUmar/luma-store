import type { CartItem, Product } from '@/features/products/types';
import { formatPrice } from '@/lib/utils';

export const storeWhatsAppNumber = '212600000000';

type OrderCustomerDetails = {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
};

type OrderLineForMessage = {
  item: CartItem;
  product: Product;
};

type BuildWhatsAppOrderMessageOptions = {
  orderId: string;
  customerDetails: OrderCustomerDetails;
  orderLines: OrderLineForMessage[];
  subtotalInCents: number;
  shippingInCents: number;
  totalInCents: number;
};

export function buildWhatsAppOrderMessage(
  options: BuildWhatsAppOrderMessageOptions,
): string {
  const customerFullName = `${options.customerDetails.firstName} ${options.customerDetails.lastName}`.trim();

  const orderLineTexts = options.orderLines.map((orderLine) => {
    const lineTotalInCents = orderLine.product.priceInCents * orderLine.item.quantity;

    return [
      `- ${orderLine.product.name}`,
      `  Color: ${orderLine.item.selectedColor}`,
      `  Size: ${orderLine.item.selectedSize}`,
      `  Quantity: ${orderLine.item.quantity}`,
      `  Price: ${formatPrice(lineTotalInCents)}`,
    ].join('\n');
  });

  const shippingLabel = options.shippingInCents === 0
    ? 'Free'
    : formatPrice(options.shippingInCents);

  const messageParts = [
    'Hello, I would like to confirm my order.',
    '',
    `Order: ${options.orderId}`,
    '',
    'Customer details:',
    `Name: ${customerFullName}`,
    `Phone: ${options.customerDetails.phone}`,
    `Email: ${options.customerDetails.email}`,
    `Address: ${options.customerDetails.address}, ${options.customerDetails.city} ${options.customerDetails.postalCode}, ${options.customerDetails.country}`,
    '',
    'Items:',
    ...orderLineTexts,
    '',
    `Subtotal: ${formatPrice(options.subtotalInCents)}`,
    `Shipping: ${shippingLabel}`,
    `Total: ${formatPrice(options.totalInCents)}`,
    '',
    'Please confirm availability and delivery details. Thank you.',
  ];

  return messageParts.join('\n');
}

export function buildWhatsAppOrderUrl(message: string): string {
  const encodedMessage = encodeURIComponent(message);

  return `https://wa.me/${storeWhatsAppNumber}?text=${encodedMessage}`;
}
