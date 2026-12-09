import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/features/language/language-context';

const values = [
  {
    title: 'Thoughtful design',
    description:
      'We focus on clean shapes and details that matter, so every piece feels easy to wear and easy to love.',
  },
  {
    title: 'Quality first',
    description:
      'We choose materials and finishes that feel good and hold up over time, not just for one season.',
  },
  {
    title: 'Made for real life',
    description:
      'Our pieces are designed to move with you — from busy mornings to slow weekends and everything in between.',
  },
];

export function AboutPage() {
  const { t } = useLanguage();
  return (
    <div className="pb-20 md:pb-28">
      <section className="bg-[#f5f2ee]">
        <div className="container-page grid gap-10 py-14 lg:grid-cols-2 lg:items-center lg:gap-16 lg:py-20">
          <div className="max-w-[560px]">
            <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#666666]">
              About LUMA
            </p>
            <h1 className="mt-4 text-[42px] font-semibold leading-[1.05] tracking-[-0.04em] text-[#111111] sm:text-[60px]">
              A calmer way to get dressed.
            </h1>
            <p className="mt-6 text-base leading-8 text-[#666666] sm:text-lg">
              LUMA was created for women who want style without the noise. We believe the best pieces are the ones you reach for again and again — because they fit well, feel good, and look effortless.
            </p>
          </div>
          <div className="overflow-hidden rounded-[28px] bg-[#eae7e2]">
            <img
              src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1400&q=80"
              alt="Woman wearing a minimalist outfit"
              className="h-full min-h-[420px] w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-page grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#666666]">
              Our story
            </p>
            <h2 className="mt-4 text-[34px] font-semibold leading-[1.1] tracking-[-0.03em] text-[#111111] sm:text-[46px]">
              Less, but better.
            </h2>
          </div>
          <div className="space-y-6 text-base leading-8 text-[#666666]">
            <p>
              LUMA started with a simple idea: getting dressed shouldn’t feel complicated. Too many choices, too many trends, too many pieces that only work once. We wanted something different.
            </p>
            <p>
              So we built a collection around modern essentials — pieces with clean lines, beautiful fabrics, and a timeless feel. The kind of clothes that make you feel confident the moment you put them on.
            </p>
            <p>
              Every piece in our store is chosen with care. We look for quality you can feel, fits that flatter, and designs that stay relevant long after the season changes.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#faf9f7] py-20 md:py-28">
        <div className="container-page">
          <div className="max-w-[560px]">
            <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#666666]">
              What we believe
            </p>
            <h2 className="mt-4 text-[34px] font-semibold leading-[1.1] tracking-[-0.03em] text-[#111111] sm:text-[46px]">
              The details make the difference.
            </h2>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {values.map((value, index) => {
              return (
                <div key={value.title} className="rounded-[24px] bg-white p-8">
                  <p className="text-sm font-medium text-[#999999]">0{index + 1}</p>
                  <h3 className="mt-6 text-2xl font-semibold tracking-[-0.02em] text-[#111111]">
                    {value.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-[#666666]">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-page grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="overflow-hidden rounded-[28px] bg-[#f6f5f3]">
            <img
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1400&q=80"
              alt="A curated clothing collection"
              className="h-full min-h-[420px] w-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="max-w-[520px]">
            <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#666666]">
              Join the journey
            </p>
            <h2 className="mt-4 text-[34px] font-semibold leading-[1.1] tracking-[-0.03em] text-[#111111] sm:text-[46px]">
              Built for your everyday.
            </h2>
            <p className="mt-6 text-base leading-8 text-[#666666]">
              We’re here to help you build a wardrobe that feels like you. Fewer pieces, better choices, and more confidence every day.
            </p>
            <Button className="mt-10 rounded-full px-8" size="lg" asChild>
              <Link to="/shop">
                Shop the collection
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
