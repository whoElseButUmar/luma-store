import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/features/theme/theme-context';
import { useLanguage } from '@/features/language/language-context';

export function ThemeToggle() {
  const { resolvedTheme, setMode } = useTheme();
  const { t } = useLanguage();
  const isDark = resolvedTheme === 'dark';

  return (
    <button
      type="button"
      className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#111111] transition-colors hover:bg-black/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2 dark:text-zinc-100 dark:hover:bg-white/10 dark:focus-visible:ring-white dark:focus-visible:ring-offset-zinc-950"
      aria-label={isDark ? t('theme.light') : t('theme.dark')}
      onClick={() => {
        setMode(isDark ? 'light' : 'dark');
      }}
    >
      {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
    </button>
  );
}
