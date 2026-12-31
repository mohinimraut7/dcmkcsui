import { MapPin } from 'lucide-react';
import { OFFICE } from '../../config/office';
import { useT } from '../../i18n/useT';

// Map placeholder: opens the office in Google Maps.
export default function FooterOffice() {
  const { t, pick } = useT();
  return (
    <section>
      <h2 className="mb-3 border-b border-white/15 pb-2 font-bold">{t('app.office')}</h2>
      <a href={OFFICE.mapUrl} target="_blank" rel="noreferrer" className="block overflow-hidden rounded-lg border border-white/20 bg-white/5 hover:border-gold">
        <div className="relative grid h-24 place-items-center bg-[linear-gradient(#ffffff14_1px,transparent_1px),linear-gradient(90deg,#ffffff14_1px,transparent_1px)] bg-size-[22px_22px]">
          <MapPin size={30} className="text-gold" aria-hidden />
        </div>
        <p className="px-3 py-2.5 text-sm">{pick(OFFICE.address)}<span className="block text-gold">{t('footer.map')}</span></p>
      </a>
    </section>
  );
}
