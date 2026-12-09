import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { useCart } from '@/features/cart/cart-context';
import { products } from '@/features/products/catalog';
import { formatPrice } from '@/lib/utils';
import { saveOrder } from '@/features/orders/order-store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

type CheckoutForm = {
  email: string;
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
  phone: string;
};

const emptyForm: CheckoutForm = {
  email: '',
  firstName: '',
  lastName: '',
  address: '',
  city: '',
  postalCode: '',
  country: 'Morocco',
  phone: '',
};

export function CheckoutPage() {
  const { cartItems, cartSubtotalInCents, clearCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState<CheckoutForm>(emptyForm);
  const [errorMessage, setErrorMessage] = useState('');
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  const [completedOrderId, setCompletedOrderId] = useState<string | null>(null);

  const shippingInCents = cartSubtotalInCents >= 10000 || cartSubtotalInCents === 0 ? 0 : 1500;
  const totalInCents = cartSubtotalInCents + shippingInCents;

  function updateField(field: keyof CheckoutForm, value: string) {
    setForm((currentForm) => {
      return {
        ...currentForm,
        [field]: value,
      };
    });
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (cartItems.length === 0) {
      setErrorMessage('Your bag is empty. Add a product before checking out.');
      return;
    }

    if (
      !form.email ||
      !form.firstName ||
      !form.lastName ||
      !form.address ||
      !form.city ||
      !form.postalCode ||
      !form.phone
    ) {
      setErrorMessage('Please fill in all the required fields.');
      return;
    }

    setIsPlacingOrder(true);
    setErrorMessage('');

    const orderId = `LUMA-${Date.now().toString().slice(-6)}`;

    saveOrder({
      id: orderId,
      createdAt: new Date().toISOString(),
      email: form.email,
      totalInCents,
      itemCount: cartItems.reduce((total, item) => {
        return total + item.quantity;
      }, 0),
    });

    window.setTimeout(() => {
      clearCart();
      setCompletedOrderId(orderId);
      setIsPlacingOrder(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 700);
  }

  if (completedOrderId) {
    return (
      <div className="container-page py-20 md:py-28">
        <div className="mx-auto max-w-[640px] rounded-[32px] bg-[#faf9f7] px-6 py-14 text-center sm:px-10">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#eaf7ee] text-[#1f8f4e]">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <p className="mt-6 text-[12px] font-semibold uppercase tracking-[0.2em] text-[#666666]">
            Order confirmed
          </p>
          <h1 className="mt-4 text-[36px] font-semibold tracking-[-0.03em] text-[#111111]">
            Thank you for your order.
          </h1>
          <p className="mx-auto mt-5 max-w-[420px] text-base leading-8 text-[#666666]">
            Your order <span className="font-medium text-[#111111]">{completedOrderId}</span> has been received. This is a demo checkout, so no real payment was taken.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button className="rounded-full px-8" size="lg" asChild>
              <Link to="/shop">Continue shopping</Link>
            </Button>
            <Button variant="outline" className="rounded-full px-8" size="lg" onClick={() => navigate('/')}>
              Go to home
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-20 md:pb-28">
      <section className="border-b border-black/5 bg-[#faf9f7]">
        <div className="container-page py-14 md:py-20">
          <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#666666]">
            Checkout
          </p>
          <h1 className="mt-4 text-[40px] font-semibold leading-[1.05] tracking-[-0.04em] text-[#111111] sm:text-[56px]">
            Complete your order
          </h1>
          <p className="mt-5 max-w-[560px] text-base leading-8 text-[#666666]">
            This is a demo checkout. No real payment is processed.
          </p>
        </div>
      </section>

      <div className="container-page pt-10 md:pt-14">
        <div className="grid gap-10 lg:grid-cols-[1fr_420px] lg:gap-14">
          <form className="space-y-10" onSubmit={handleSubmit}>
            <div>
              <h2 className="text-xl font-semibold tracking-[-0.02em] text-[#111111]">
                Contact information
              </h2>
              <div className="mt-6 grid gap-5">
                <div className="grid gap-2">
                  <Label htmlFor="email">Email address *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={(event) => {
                      updateField('email', event.target.value);
                    }}
                    placeholder="you@example.com"
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="phone">Phone number *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={form.phone}
                    onChange={(event) => {
                      updateField('phone', event.target.value);
                    }}
                    placeholder="+212 ..."
                    required
                  />
                </div>
              </div>
            </div>

            <div className="border-t border-black/5 pt-10">
              <h2 className="text-xl font-semibold tracking-[-0.02em] text-[#111111]">
                Shipping address
              </h2>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div className="grid gap-2">
                  <Label htmlFor="firstName">First name *</Label>
                  <Input
                    id="firstName"
                    value={form.firstName}
                    onChange={(event) => {
                      updateField('firstName', event.target.value);
                    }}
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="lastName">Last name *</Label>
                  <Input
                    id="lastName"
                    value={form.lastName}
                    onChange={(event) => {
                      updateField('lastName', event.target.value);
                    }}
                    required
                  />
                </div>
                <div className="grid gap-2 sm:col-span-2">
                  <Label htmlFor="address">Address *</Label>
                  <Input
                    id="address"
                    value={form.address}
                    onChange={(event) => {
                      updateField('address', event.target.value);
                    }}
                    placeholder="Street address"
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="city">City *</Label>
                  <Input
                    id="city"
                    value={form.city}
                    onChange={(event) => {
                      updateField('city', event.target.value);
                    }}
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="postalCode">Postal code *</Label>
                  <Input
                    id="postalCode"
                    value={form.postalCode}
                    onChange={(event) => {
                      updateField('postalCode', event.target.value);
                    }}
                    required
                  />
                </div>
                <div className="grid gap-2 sm:col-span-2">
                  <Label htmlFor="country">Country</Label>
                  <Input
                    id="country"
                    value={form.country}
                    onChange={(event) => {
                      updateField('country', event.target.value);
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="border-t border-black/5 pt-10">
              <h2 className="text-xl font-semibold tracking-[-0.02em] text-[#111111]">Payment</h2>
              <div className="mt-6 rounded-2xl border border-black/10 bg-[#faf9f7] px-5 py-5">
                <p className="text-sm font-medium text-[#111111]">Demo payment</p>
                <p className="mt-2 text-sm leading-7 text-[#666666]">
                  No real payment is taken. Click “Place order” to simulate a successful checkout.
                </p>
              </div>
            </div>

            {errorMessage ? (
              <p className="rounded-2xl bg-[#fff1f1] px-4 py-3 text-sm text-[#b83d3d]">
                {errorMessage}
              </p>
            ) : null}

            <Button
              type="submit"
              size="lg"
              className="w-full rounded-full sm:w-auto sm:px-10"
              disabled={isPlacingOrder}
            >
              {isPlacingOrder ? 'Placing order...' : 'Place order'}
            </Button>
          </form>

          <div>
            <div className="rounded-[28px] bg-[#faf9f7] p-6 sm:p-8">
              <h2 className="text-xl font-semibold tracking-[-0.02em] text-[#111111]">
                In your bag
              </h2>
              <div className="mt-6 space-y-5">
                {cartItems.length === 0 ? (
                  <p className="text-sm text-[#666666]">Your bag is empty.</p>
                ) : (
                  cartItems.map((item) => {
                    const product = products.find((candidate) => {
                      return candidate.id === item.productId;
                    });

                    if (!product) {
                      return null;
                    }

                    return (
                      <div key={item.lineId} className="flex gap-4">
                        <div className="h-20 w-16 flex-shrink-0 overflow-hidden rounded-xl bg-[#f0eeeb]">
                          <img
                            src={product.imageUrl}
                            alt={product.name}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-medium text-[#111111]">{product.name}</p>
                          <p className="mt-1 text-xs text-[#666666]">
                            {item.selectedColor} / {item.selectedSize}
                          </p>
                          <p className="mt-1 text-xs text-[#666666]">Qty {item.quantity}</p>
                        </div>
                        <p className="text-sm text-[#111111]">
                          {formatPrice(product.priceInCents * item.quantity)}
                        </p>
                      </div>
                    );
                  })
                )}
              </div>

              <div className="mt-8 space-y-4 border-t border-black/5 pt-6">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#666666]">Subtotal</span>
                  <span className="text-[#111111]">{formatPrice(cartSubtotalInCents)}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#666666]">Shipping</span>
                  <span className="text-[#111111]">
                    {shippingInCents === 0 ? 'Free' : formatPrice(shippingInCents)}
                  </span>
                </div>
                <div className="flex items-center justify-between border-t border-black/5 pt-4">
                  <span className="text-base font-medium text-[#111111]">Total</span>
                  <span className="text-xl font-semibold text-[#111111]">
                    {formatPrice(totalInCents)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
