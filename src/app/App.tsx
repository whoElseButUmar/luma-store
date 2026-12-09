import { BrowserRouter, Route, Routes } from "react-router-dom";
import { CartProvider } from "@/features/cart/cart-context";
import { ThemeProvider } from "@/features/theme/theme-context";
import { StoreLayout } from "@/components/layout/store-layout";
import { HomePage } from "@/pages/home-page";
import { ShopPage } from "@/pages/shop-page";
import { ProductPage } from "@/pages/product-page";
import { CartPage } from "@/pages/cart-page";
import { CheckoutPage } from "@/pages/checkout-page";
import { WishlistPage } from "@/pages/wishlist-page";
import { AboutPage } from "@/pages/about-page";
import { ContactPage } from "@/pages/contact-page";
import { FaqPage } from "@/pages/faq-page";
import { NotFoundPage } from "@/pages/not-found-page";
import { ScrollToTop } from "@/app/scroll-to-top";
import { LanguageProvider } from "@/features/language/language-context";

export function App() {
  return (
    <ThemeProvider>
      <CartProvider>
        <BrowserRouter>
          <ScrollToTop />
          <LanguageProvider>
            <Routes>
              <Route element={<StoreLayout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/shop" element={<ShopPage />} />
                <Route path="/product/:productId" element={<ProductPage />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/checkout" element={<CheckoutPage />} />
                <Route path="/wishlist" element={<WishlistPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/faq" element={<FaqPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Route>
            </Routes>
          </LanguageProvider>
        </BrowserRouter>
      </CartProvider>
    </ThemeProvider>
  );
}
