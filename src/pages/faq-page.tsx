import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/features/language/language-context';

const faqItems = [
  { questionKey: 'faq.q1', answerKey: 'faq.a1' },
  { questionKey: 'faq.q2', answerKey: 'faq.a2' },
  { questionKey: 'faq.q3', answerKey: 'faq.a3' },
  { questionKey: 'faq.q4', answerKey: 'faq.a4' },
  { questionKey: 'faq.orderQuestion', answerKey: 'faq.orderAnswer' },
  { questionKey: 'faq.q6', answerKey: 'faq.a6' },
];

export function FaqPage() {
  const { t } = useLanguage();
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
          <p className="text-sm font-semibold text-[#111111]">{t('faq.stillQuestion')}</p>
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
          {faqItems.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div key={faq.questionKey}>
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
                  <span className="text-base font-medium text-[#111111]">{t(faq.questionKey)}</span>
                  <ChevronDown
                    className={cn(
                      'h-5 w-5 flex-shrink-0 text-[#666666] transition-transform duration-200',
                      isOpen ? 'rotate-180' : '',
                    )}
                  />
                </button>
                {isOpen ? (
                  <p className="max-w-[680px] pb-6 text-sm leading-7 text-[#666666]">
                    {t(faq.answerKey)}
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
