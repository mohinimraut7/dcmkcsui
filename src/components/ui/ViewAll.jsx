import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useT } from '../../i18n/useT';

export default function ViewAll({ to, label = 'common.viewAll' }) {
  const { t } = useT();
  return <Link to={to} className="inline-flex shrink-0 items-center gap-1 text-[13px] font-bold text-navy hover:underline">{t(label)}<ArrowRight size={14} aria-hidden /></Link>;
}
