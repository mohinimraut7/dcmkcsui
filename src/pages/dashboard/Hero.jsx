import Backdrop from '../../components/ui/Backdrop';
import { ASSETS } from '../../config/office';
import { useT } from '../../i18n/useT';

export default function Hero() {
  const { t } = useT();
  return (
    <section className="relative isolate overflow-hidden rounded-xl border border-line bg-linear-to-r from-[#fdf8ee] to-[#fbeeda]">
      <Backdrop images={ASSETS.hero} className="object-cover object-bottom md:object-right" />
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-[#fdf5e8] from-45% to-transparent to-75% md:hidden" aria-hidden />
      <div className="relative px-6 pb-44 pt-9 md:pb-9 md:max-w-[60%] lg:max-xl:max-w-[46%] lg:px-9 lg:pb-11 lg:pt-11">
        <p className="text-sm font-extrabold text-navy">{t('app.centre')}</p>
        <h1 className="mt-2 font-serif text-3xl font-medium italic leading-tight text-navy xl:text-[2.6rem]">{t('app.oneDistrict')} {t('app.onePlatform')}</h1>
        <p className="mt-2 max-w-lg font-serif text-lg font-bold text-amber-ink xl:text-[1.35rem]">{t('app.tagline')}</p>
        <div className="mt-5 h-1 w-24 rounded-full bg-gold" />
      </div>
    </section>
  );
}
