import { useDispatch, useSelector } from 'react-redux';
import { setSidebar } from '../../app/uiSlice';
import { navFor } from '../../config/nav';
import { useAuth } from '../../context/AuthContext';
import { useT } from '../../i18n/useT';
import Brand from './Brand';
import SidebarLink from './SidebarLink';

export default function Sidebar() {
  const open = useSelector((state) => state.ui.sidebarOpen);
  const dispatch = useDispatch();
  const { user } = useAuth();
  const { t } = useT();
  const close = () => dispatch(setSidebar(false));
  return (
    <>
      {open && <button type="button" aria-label={t('common.close')} onClick={close} className="fixed inset-0 z-30 bg-navy/50 lg:hidden" />}
      <aside id="sidebar" className={`fixed inset-y-0 left-0 z-40 w-64 overflow-y-auto bg-linear-to-b from-deep to-[#061f3c] px-3 py-5 transition-[transform,visibility] lg:visible lg:translate-x-0 ${open ? '' : 'invisible -translate-x-full'}`}>
        <div className="px-2"><Brand /></div>
        <nav aria-label={t('nav.main')} className="mt-5 space-y-1">
          {navFor(user.role).map(({ key, ...item }) => <SidebarLink key={key} name={key} {...item} onClick={close} />)}
        </nav>
      </aside>
    </>
  );
}
