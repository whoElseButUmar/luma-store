import { Link } from 'react-router-dom';
import { useLanguage } from '@/features/language/language-context';

export function Footer() {
  const { t } = useLanguage();

  const footerColumns = [
    {
      title: t('footer.shop'),
      links: [
        { label: t('footer.newArrivals'), to: '/shop?tag=new' },
        { label: t('footer.dresses'), to: '/shop?category=dresses' },
        { label: t('footer.shoes'), to: '/shop?category=shoes' },
        { label: t('footer.bags'), to: '/shop?category=bags' },
        { label: t('footer.accessories'), to: '/shop?category=accessories' },
      ],
    },
    {
      title: t('footer.company'),
      links: [
        { label: t('footer.about'), to: '/about' },
        { label: t('footer.contact'), to: '/contact' },
        { label: t('footer.faq'), to: '/faq' },
      ],
    },
    {
      title: t('footer.help'),
      links: [
        { label: t('footer.shippingReturns'), to: '/faq' },
        { label: t('footer.sizeGuide'), to: '/faq' },
        { label: t('footer.trackOrder'), to: '/faq' },
        { label: t('footer.privacy'), to: '/faq' },
      ],
    },
  ];

  return (
    <footer className="border-t border-black/5 bg-[#faf9f7] dark:border-white/10 dark:bg-zinc-900">
      <div className="container-page py-14 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <p className="text-[30px] font-semibold tracking-[-0.04em] text-[#111111] dark:text-zinc-100">LUMA</p>
            <p className="mt-4 max-w-[320px] text-sm leading-7 text-[#666666] dark:text-zinc-400">
              Modern essentials for women. Thoughtful pieces, clean design, and everyday comfort.
            </p>
            <div className="mt-8">
              <p className="text-sm font-medium text-[#111111] dark:text-zinc-100">Join our newsletter</p>
              <p className="mt-2 text-sm text-[#666666] dark:text-zinc-400">
                Get 10% off your first order and early access to new arrivals.
              </p>
              <form
                className="mt-4 flex max-w-[360px] gap-2"
                onSubmit={(event) => {
                  event.preventDefault();
                }}
              >
                <input
                  type="email"
                  placeholder={t('footer.emailPlaceholder')}
                  className="h-11 min-w-0 flex-1 rounded-full border border-black/10 bg-white px-4 text-sm outline-none focus:border-[#111111] dark:border-white/10 dark:bg-zinc-950 dark:text-zinc-100 dark:focus:border-zinc-100"
                  aria-label="Email address"
                />
                <button
                  type="submit"
                  className="inline-flex h-11 items-center justify-center rounded-full bg-[#111111] px-5 text-sm font-medium text-white transition-colors hover:bg-black/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200 dark:focus-visible:ring-zinc-100"
                >
                  {t('footer.join')}
                </button>
              </form>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {footerColumns.map((column) => {
              return (
                <div key={column.title}>
                  <p className="text-sm font-semibold text-[#111111] dark:text-zinc-100">{column.title}</p>
                  <ul className="mt-4 space-y-3">
                    {column.links.map((link) => {
                      return (
                        <li key={link.label}>
                          <Link
                            to={link.to}
                            className="text-sm text-[#666666] transition-colors hover:text-[#111111] dark:text-zinc-400 dark:hover:text-zinc-100"
                          >
                            {link.label}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-black/5 pt-6 text-sm text-[#777777] dark:border-white/10 dark:text-zinc-400 md:flex-row md:items-center md:justify-between">
          <p>{t('footer.rights')}</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <span>{t('footer.location')}</span>
            <span>{t('footer.secureCheckout')}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
