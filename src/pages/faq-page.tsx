import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Link } from 'react-router-dom';

const faqs = [
  {
    question: 'Do you ship internationally?',
    answer:
      'Yes. We ship to many countries. Shipping costs and delivery times are shown at checkout based on your location.',
  },
  {
    question: 'How long does delivery take?',
    answer:
      'Orders are usually processed within 1–2 business days. Delivery typically takes 3–7 business days depending on your location.',
  },
  {
    question: 'What is your return policy?',
    answer:
      'You can return items within 30 days of delivery. Items must be unworn, unwashed, and in their original condition. Once we receive your return, we’ll process your refund.',
  },
  {
    question: 'How do I choose the right size?',
    answer:
      'Each product page includes available sizes. If you are between sizes, we usually recommend sizing up for a more relaxed fit. You can also contact us for help before ordering.',
  },
  {
    question: 'Is this a real store?',
    answer:
      'This is a demo storefront built to showcase a modern shopping experience. The checkout does not process real payments and no real orders are shipped.',
  },
  {
    question: 'How can I contact you?',
    answer:
      'You can reach us through the contact page. We do our best to respond within 24 hours on business days.',
  },
];

export function FaqPage() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <div className="pb-20 md:pb-28">
      <section className="border-b border-black/5 bg-[#faf9f7]">
        <div className="container-page py-14 md:py-20">
          <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#666666]">
            Help & FAQ
          </p>
          <h1 className="mt-4 text-[40px] font-semibold leading-[1.05] tracking-[-0.04em] text-[#111111] sm:text-[56px]">
            Frequently asked questions
          </h1>
          <p className="mt-5 max-w-[560px] text-base leading-8 text-[#666666]">
            Quick answers to the things people ask most. If you still need help, we’re here.
          </p>
        </div>
      </section>

      <div className="container-page grid gap-12 pt-10 md:pt-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <p className="text-sm font-semibold text-[#111111]">Still have a question?</p>
          <p className="mt-3 text-sm leading-7 text-[#666666]">
            Can’t find what you’re looking for? Our team will be happy to help.
          </p>
          <Link
            to="/contact"
            className="mt-5 inline-flex text-sm font-medium text-[#111111] underline decoration-black/20 underline-offset-8 hover:decoration-black/60"
          >
            Contact us
          </Link>
        </div>

        <div className="divide-y divide-black/5 border-y border-black/5">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div key={faq.question}>
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-6 py-6 text-left"
                  onClick={() => {
                    setOpenIndex((currentIndex) => {
                      if (currentIndex === index) {
                        return -1;
                      }

                      return index;
                    });
                  }}
                  aria-expanded={isOpen}
                >
                  <span className="text-base font-medium text-[#111111]">{faq.question}</span>
                  <ChevronDown
                    className={cn(
                      'h-5 w-5 flex-shrink-0 text-[#666666] transition-transform duration-200',
                      isOpen ? 'rotate-180' : '',
                    )}
                  />
                </button>
                {isOpen ? (
                  <p className="max-w-[680px] pb-6 text-sm leading-7 text-[#666666]">
                    {faq.answer}
                  </p>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
