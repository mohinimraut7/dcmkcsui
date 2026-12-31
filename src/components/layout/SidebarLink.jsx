import { NavLink } from 'react-router-dom';
import { useT } from '../../i18n/useT';

const BASE = 'group flex items-center gap-3 rounded-full px-4 py-2.5 text-[15px] font-medium transition-colors';
const style = ({ isActive }) => `${BASE} ${isActive ? 'bg-linear-to-r from-[#f7dc9a] to-[#e2b04a] font-bold text-navy' : 'text-white/90 hover:bg-white/10'}`;

export default function SidebarLink({ to, name, icon: Icon, onClick }) {
  const { t } = useT();
  return (
    <NavLink to={to} end={to === '/'} onClick={onClick} className={style}>
      <Icon size={19} aria-hidden />
      <span className="flex-1">{t(`nav.${name}`)}</span>
      <span className="hidden size-1.5 rounded-full bg-[#8a5a08] group-aria-[current=page]:block" aria-hidden />
    </NavLink>
  );
}
