import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/features/language/language-context';

export function NotFoundPage() {
  const { t } = useLanguage();
  return (
    <div className="container-page py-24 text-center md:py-32">
      <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#666666]">
        404
      </p>
      <h1 className="mt-4 text-[42px] font-semibold tracking-[-0.04em] text-[#111111] sm:text-[64px]">
        Page not found.
      </h1>
      <p className="mx-auto mt-5 max-w-[420px] text-base leading-8 text-[#666666]">
        The page you’re looking for doesn’t exist or may have been moved.
      </p>
      <Button className="mt-10 rounded-full px-8" size="lg" asChild>
        <Link to="/">{t('notFound.goHome')}</Link>
      </Button>
    </div>
  );
}
