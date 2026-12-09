import {
  ArrowRight,
  Truck,
  ShieldCheck,
  RefreshCcw,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";
import {
  products,
  featuredProductIds,
  categoryLabels,
} from "@/features/products/catalog";
import type { ProductCategory } from "@/features/products/types";
import { ProductCard } from "@/components/product/product-card";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/features/language/language-context";
const categoryCards: Array<{
  category: ProductCategory;
  imageUrl: string;
  label: string;
}> = [
  {
    category: "dresses",
    label: "Dresses",
    imageUrl:
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=1200&q=80",
  },
  {
    category: "bags",
    label: "Bags",
    imageUrl:
      "https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=1200&q=80",
  },
  {
    category: "shoes",
    label: "Shoes",
    imageUrl:
      "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=1200&q=80",
  },
  {
    category: "accessories",
    label: "Accessories",
    imageUrl:
      "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=1200&q=80",
  },
];

const perks = [
  {
    icon: Truck,
    title: "Free shipping",
    description: "On all orders over $100, delivered to your door.",
  },
  {
    icon: RefreshCcw,
    title: "Easy returns",
    description: "30 days to change your mind. No stress.",
  },
  {
    icon: ShieldCheck,
    title: "Confirm on WhatsApp",
    description:
      "Place your order on the site, then confirm the details with us on WhatsApp.",
  },
  {
    icon: Sparkles,
    title: "Quality pieces",
    description: "Made to last, designed to feel good.",
  },
];

export function HomePage() {
  const { t } = useLanguage();
  const featuredProducts = products.filter((product) => {
    return featuredProductIds.includes(product.id);
  });

  const newArrivals = products
    .filter((product) => {
      return product.tag === "New" || product.tag === "Trending";
    })
    .slice(0, 4);

  return (
    <div>
      <section className="relative overflow-hidden bg-[#f5f2ee]">
        <div className="container-page grid min-h-[calc(100vh-112px)] items-center gap-10 py-10 lg:grid-cols-[0.95fr_1.05fr] lg:py-0">
          <div className="relative z-10 max-w-[620px] py-6 lg:py-16">
            <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-[#666666]">
              {t("home.kicker")}
            </p>
            <h1 className="mt-6 text-[44px] font-semibold leading-[0.98] tracking-[-0.045em] text-[#111111] sm:text-[60px] lg:text-[76px]">
              {t('home.heroTitleLine1')}
              <br />
              {t('home.heroTitleLine2')}
            </h1>
            <p className="mt-6 max-w-[480px] text-base leading-8 text-[#5f5f5f] sm:text-lg">
              {t('home.heroText')}
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Button size="lg" className="rounded-full px-8" asChild>
                <Link to="/shop">
                  {t('home.shopCollection')}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-2 py-2 text-sm font-medium text-[#111111] underline decoration-black/20 underline-offset-8 transition-colors hover:decoration-black/60"
              >
                {t('home.ourStory')}
              </Link>
            </div>
            <div className="mt-14 flex gap-10 border-t border-black/10 pt-8">
              <div>
                <p className="text-2xl font-semibold tracking-[-0.03em] text-[#111111]">
                  12k+
                </p>
                <p className="mt-1 text-sm text-[#666666]">
                  {t("home.statCustomers")}
                </p>
              </div>
              <div>
                <p className="text-2xl font-semibold tracking-[-0.03em] text-[#111111]">
                  100%
                </p>
                <p className="mt-1 text-sm text-[#666666]">
                  {t("home.statQuality")}
                </p>
              </div>
              <div>
                <p className="text-2xl font-semibold tracking-[-0.03em] text-[#111111]">
                  30d
                </p>
                <p className="mt-1 text-sm text-[#666666]">
                  {t("home.statReturns")}
                </p>
              </div>
            </div>
          </div>

          <div className="relative h-[520px] overflow-hidden rounded-[28px] sm:h-[640px] lg:h-[760px]">
            <img
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1600&q=80"
              alt="Woman in elegant outfit holding shopping bags"
              className="h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4">
              <div className="rounded-2xl bg-white/90 px-5 py-4 backdrop-blur">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#666666]">
                  {t('home.linenEdit')}
                </p>
                <p className="mt-2 text-sm font-medium text-[#111111]">
                  {t("home.linenEditSub")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className="container-page">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#666666]">
                {t('home.shopByCategory')}
              </p>
              <h2 className="mt-4 text-[34px] font-semibold leading-[1.1] tracking-[-0.03em] text-[#111111] sm:text-[44px]">
                {t('home.findYourStyle')}
              </h2>
            </div>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#111111] underline decoration-black/20 underline-offset-8 hover:decoration-black/60"
            >
              {t('home.viewAllProducts')}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {categoryCards.map((card) => {
              return (
                <Link
                  key={card.category}
                  to={`/shop?category=${card.category}`}
                  className="group relative overflow-hidden rounded-[24px] bg-[#f6f5f3]"
                >
                  <div className="aspect-[4/5] overflow-hidden">
                    <img
                      src={card.imageUrl}
                      alt={categoryLabels[card.category]}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/0 to-black/0" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6">
                    <div>
                      <p className="text-xl font-medium tracking-[-0.02em] text-white">
                        {card.label}
                      </p>
                      <p className="mt-1 text-sm text-white/80">
                        {t("home.shopNow")}
                      </p>
                    </div>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#111111] transition-transform duration-200 group-hover:translate-x-1">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
      <section className="bg-[#faf9f7] py-20 md:py-28">
        <div className="container-page">
          <div className="mx-auto max-w-[640px] text-center">
            <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#666666]">
              {t('home.mostLoved')}
            </p>
            <h2 className="mt-4 text-[34px] font-semibold leading-[1.1] tracking-[-0.03em] text-[#111111] sm:text-[44px]">
              {t('home.mostLovedTitle')}
            </h2>
            <p className="mx-auto mt-5 max-w-[520px] text-base leading-8 text-[#666666]">
              {t('home.mostLovedText')}
            </p>
          </div>

          <div className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 xl:grid-cols-4">
            {featuredProducts.map((product) => {
              return <ProductCard key={product.id} product={product} />;
            })}
          </div>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className="container-page grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="overflow-hidden rounded-[28px] bg-[#f6f5f3]">
            <img
              src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1400&q=80"
              alt="Elegant woman in a minimalist outfit"
              className="h-full min-h-[420px] w-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="max-w-[520px]">
            <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#666666]">
              The Stof Store promise
            </p>
            <h2 className="mt-4 text-[34px] font-semibold leading-[1.1] tracking-[-0.03em] text-[#111111] sm:text-[48px]">
              Less noise.
              <br />
              More you.
            </h2>
            <p className="mt-6 text-base leading-8 text-[#666666]">
              We believe getting dressed should feel simple. That’s why we
              create pieces that are easy to wear, easy to love, and made to
              stay in your wardrobe for years — not just a season.
            </p>
            <p className="mt-4 text-base leading-8 text-[#666666]">
              Every item is thoughtfully selected for its quality, comfort, and
              timeless appeal. No trends that fade. Just style that feels like
              you.
            </p>
            <Button className="mt-10 rounded-full px-8" size="lg" asChild>
              <Link to="/about">{t("home.learnMore")}</Link>
            </Button>
          </div>
        </div>
      </section>
      <section className="border-y border-black/5 bg-white py-14">
        <div className="container-page grid gap-10 sm:grid-cols-2 xl:grid-cols-4">
          {perks.map((perk) => {
            const Icon = perk.icon;

            return (
              <div key={perk.title} className="flex gap-4">
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-[#f6f5f3] text-[#111111]">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#111111]">
                    {perk.title}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[#666666]">
                    {perk.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
      <section className="bg-[#faf9f7] py-20 md:py-28">
        <div className="container-page">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#666666]">
                New arrivals
              </p>
              <h2 className="mt-4 text-[34px] font-semibold leading-[1.1] tracking-[-0.03em] text-[#111111] sm:text-[44px]">
                Fresh picks, just in.
              </h2>
            </div>
            <Link
              to="/shop?tag=new"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#111111] underline decoration-black/20 underline-offset-8 hover:decoration-black/60"
            >
              Shop new arrivals
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 xl:grid-cols-4">
            {newArrivals.map((product) => {
              return <ProductCard key={product.id} product={product} />;
            })}
          </div>
        </div>
      </section>
      <section className="relative overflow-hidden py-24 md:py-32">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1800&q=80"
            alt="Clothing collection on hangers"
            className="h-full w-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        <div className="container-page relative">
          <div className="max-w-[560px]">
            <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-white/80">
              Join the Stof Store world
            </p>
            <h2 className="mt-4 text-[36px] font-semibold leading-[1.1] tracking-[-0.03em] text-white sm:text-[52px]">
              Get 10% off your first order.
            </h2>
            <p className="mt-5 max-w-[440px] text-base leading-8 text-white/85">
              Sign up for early access to new drops, styling tips, and exclusive
              offers.
            </p>
            <form
              className="mt-8 flex max-w-[440px] flex-col gap-3 sm:flex-row"
              onSubmit={(event) => {
                event.preventDefault();
              }}
            >
              <input
                type="email"
                placeholder={t("home.emailPlaceholder")}
                aria-label="Email address"
                className="h-12 min-w-0 flex-1 rounded-full border border-white/30 bg-white/10 px-5 text-sm text-white placeholder:text-white/70 outline-none backdrop-blur focus:border-white/70"
              />
              <button
                type="submit"
                className="inline-flex h-12 items-center justify-center rounded-full bg-white px-7 text-sm font-medium text-[#111111] transition-colors hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black/40"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
