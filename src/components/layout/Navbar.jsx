import { LogOut, Menu } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { setSidebar } from '../../app/uiSlice';
import { useAuth } from '../../context/AuthContext';
import { useT } from '../../i18n/useT';
import GlobalSearch from './GlobalSearch';
import LangSelect from './LangSelect';
import NotificationBell from './NotificationBell';
import UserMenu from './UserMenu';

export default function Navbar() {
  const dispatch = useDispatch();
  const { signOut } = useAuth();
  const { t } = useT();
  return (
    <header className="sticky top-0 z-20 flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-line bg-[#fdfbf7] px-4 py-3 sm:px-6">
      <button type="button" onClick={() => dispatch(setSidebar(true))} aria-label={t('nav.open')} aria-controls="sidebar" className="rounded-lg p-2 hover:bg-white lg:hidden"><Menu size={22} /></button>
      <p className="text-xl font-extrabold tracking-tight text-navy">DCMKCS</p>
      <p className="hidden max-w-52 border-l-2 border-gold pl-3 text-xs font-medium leading-snug xl:block">{t('app.command')}</p>
      <GlobalSearch />
      <div className="ml-auto flex items-center gap-1.5 sm:gap-2.5">
        <NotificationBell /><LangSelect /><UserMenu />
        <button type="button" onClick={signOut} aria-label={t('login.logout')} title={t('login.logout')} className="rounded-lg p-2 text-navy hover:bg-white"><LogOut size={19} /></button>
      </div>
    </header>
  );
}
