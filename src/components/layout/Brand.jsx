import { ASSETS } from '../../config/office';
import { useT } from '../../i18n/useT';

export default function Brand() {
  const { t } = useT();
  return (
    <div className="text-white">
      <div className="flex items-center gap-3 border-b border-white/15 pb-4">
        <img src={ASSETS.emblem} alt="" className="h-11 w-auto" />
        <p className="text-xs font-semibold leading-snug">{t('app.government')}<span className="block font-normal text-white/80">{t('app.office')}</span></p>
      </div>
      <img src={ASSETS.logo} alt="DCMKCS" className="mt-4 h-9 w-auto" />
      <p className="mt-2 text-xs leading-relaxed text-white/80">{t('app.fullName')}</p>
    </div>
  );
}
