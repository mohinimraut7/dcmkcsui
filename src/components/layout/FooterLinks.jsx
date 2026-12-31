import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useT } from '../../i18n/useT';

export default function FooterLinks({ title, links }) {
  const { t } = useT();
  return (
    <nav aria-label={title}>
      <h2 className="mb-3 border-b border-white/15 pb-2 font-bold">{title}</h2>
      <ul className="space-y-2 text-sm">
        {links.map(([to, key]) => (
          <li key={to}><Link to={to} className="inline-flex items-center gap-2 text-white/90 hover:text-gold"><ChevronRight size={15} className="text-gold" aria-hidden />{t(`nav.${key}`)}</Link></li>
        ))}
      </ul>
    </nav>
  );
}
