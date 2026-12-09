import { Link } from 'react-router-dom';

const footerColumns = [
  {
    title: 'Shop',
    links: [
      { label: 'New Arrivals', to: '/shop?tag=new' },
      { label: 'Dresses', to: '/shop?category=dresses' },
      { label: 'Shoes', to: '/shop?category=shoes' },
      { label: 'Bags', to: '/shop?category=bags' },
      { label: 'Accessories', to: '/shop?category=accessories' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About LUMA', to: '/about' },
      { label: 'Contact', to: '/contact' },
      { label: 'FAQ', to: '/faq' },
    ],
  },
  {
    title: 'Help',
    links: [
      { label: 'Shipping & Returns', to: '/faq' },
      { label: 'Size Guide', to: '/faq' },
      { label: 'Track Order', to: '/faq' },
      { label: 'Privacy Policy', to: '/faq' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-black/5 bg-[#faf9f7]">
      <div className="container-page py-14 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <p className="text-[30px] font-semibold tracking-[-0.04em] text-[#111111]">LUMA</p>
            <p className="mt-4 max-w-[320px] text-sm leading-7 text-[#666666]">
              Modern essentials for women. Thoughtful pieces, clean design, and everyday comfort.
            </p>
            <div className="mt-8">
              <p className="text-sm font-medium text-[#111111]">Join our newsletter</p>
              <p className="mt-2 text-sm text-[#666666]">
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
                  placeholder="Email address"
                  className="h-11 min-w-0 flex-1 rounded-full border border-black/10 bg-white px-4 text-sm outline-none focus:border-[#111111]"
                  aria-label="Email address"
                />
                <button
                  type="submit"
                  className="inline-flex h-11 items-center justify-center rounded-full bg-[#111111] px-5 text-sm font-medium text-white transition-colors hover:bg-black/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2"
                >
                  Join
                </button>
              </form>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {footerColumns.map((column) => {
              return (
                <div key={column.title}>
                  <p className="text-sm font-semibold text-[#111111]">{column.title}</p>
                  <ul className="mt-4 space-y-3">
                    {column.links.map((link) => {
                      return (
                        <li key={link.label}>
                          <Link
                            to={link.to}
                            className="text-sm text-[#666666] transition-colors hover:text-[#111111]"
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

        <div className="mt-14 flex flex-col gap-4 border-t border-black/5 pt-6 text-sm text-[#777777] md:flex-row md:items-center md:justify-between">
          <p>© 2026 LUMA. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <span>Morocco</span>
            <span>English</span>
            <span>Secure checkout</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
