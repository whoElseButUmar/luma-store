import { Globe } from 'lucide-react';
import { useLanguage } from '@/features/language/language-context';
import type { LanguageCode } from '@/features/language/types';

type LanguageSwitcherProps = {
  className?: string;
};

export function LanguageSwitcher({ className }: LanguageSwitcherProps) {
  const { language, options, setLanguage, t } = useLanguage();

  return (
    <label className={className}>
      <span className="sr-only">{t('nav.language')}</span>
      <div className="relative inline-flex items-center">
        <Globe className="pointer-events-none absolute left-3 h-4 w-4 text-[#555555]" />
        <select
          value={language}
          onChange={(event) => {
            setLanguage(event.target.value as LanguageCode);
          }}
          className="h-10 appearance-none rounded-full border border-black/10 bg-white py-2 pl-9 pr-8 text-sm font-medium text-[#111111] outline-none transition-colors hover:border-black/25 focus:border-[#111111] focus:ring-1 focus:ring-[#111111]"
          aria-label={t('nav.language')}
        >
          {options.map((option) => {
            return (
              <option key={option.code} value={option.code}>
                {option.nativeLabel}
              </option>
            );
          })}
        </select>
        <span className="pointer-events-none absolute right-3 text-[10px] text-[#666666]">▼</span>
      </div>
    </label>
  );
}
