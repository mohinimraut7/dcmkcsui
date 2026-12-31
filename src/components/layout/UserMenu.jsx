import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useT } from '../../i18n/useT';
import Dropdown from './Dropdown';

const SHORT = { collector: 'CO', superadmin: 'SA' };
const initials = (name) => name.replace(/^(Dr|डॉ)\. /, '').split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase();

export default function UserMenu() {
  const { user } = useAuth();
  const { t, pick, lang } = useT();
  const badge = (lang === 'en' && SHORT[user.role]) || initials(pick(user.name) || user.userId);
  return (
    <Dropdown button={badge} label={t('nav.account')} panelClass="w-64 p-4"
      className="grid size-10 place-items-center rounded-full bg-navy text-[13px] font-bold text-white">
      <p className="font-bold">{pick(user.name)}</p>
      <p className="text-[13px] text-muted">{pick(user.position)}</p>
      <Link to="/password" className="mt-3 block border-t border-line pt-3 text-sm font-semibold text-navy hover:underline">{t('login.changePassword')}</Link>
    </Dropdown>
  );
}
