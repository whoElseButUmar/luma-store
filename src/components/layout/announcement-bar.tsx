import { useLanguage } from '@/features/language/language-context';

export function AnnouncementBar() {
  const { t } = useLanguage();

  return (
    <div className="bg-[#111111] text-white">
      <div className="container-page flex min-h-10 items-center justify-center py-2 text-center text-[11px] font-medium tracking-[0.16em] uppercase">
        <p>{t('announce.freeShipping')}</p>
      </div>
    </div>
  );
}
