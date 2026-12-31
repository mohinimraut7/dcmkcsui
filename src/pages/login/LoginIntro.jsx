import Backdrop from '../../components/ui/Backdrop';
import { ASSETS } from '../../config/office';
import { useT } from '../../i18n/useT';
import GoldDivider from './GoldDivider';

export default function LoginIntro() {
  const { t } = useT();
  return (
    <section className="relative isolate flex flex-col justify-center bg-navy px-6 py-8 text-white lg:min-h-dvh lg:bg-transparent lg:py-14 lg:pl-14 lg:pr-[26%]">
      <Backdrop images={ASSETS.loginPanel} desktopFrom={1024} className="object-cover lg:object-fill" />
      <div className="mx-auto w-full max-w-md">
        <div className="flex items-center gap-4 border-b border-white/20 pb-6">
          <img src={ASSETS.emblem} alt="" className="h-14 w-auto lg:h-16" />
          <p className="text-lg font-bold leading-snug">{t('app.government')}<span className="block text-base font-normal text-white/85">{t('app.office')}</span></p>
        </div>
        <div className="text-center max-lg:hidden">
          <img src={ASSETS.logo} alt="DCMKCS" className="mx-auto mt-12 h-16 w-auto" />
          <p className="mx-auto mt-5 max-w-xs text-lg leading-relaxed text-white/90">{t('app.fullName')}</p>
          <GoldDivider />
          <p className="font-serif text-4xl font-semibold italic leading-tight">{t('app.oneDistrict')}<br />{t('app.onePlatform')}</p>
          <p className="mt-5 text-balance font-serif text-2xl italic leading-snug text-[#f0c04f]">{t('app.tagline')}</p>
        </div>
      </div>
    </section>
  );
}
