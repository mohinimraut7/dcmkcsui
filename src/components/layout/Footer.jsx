import { useAuth } from '../../context/AuthContext';
import { useT } from '../../i18n/useT';
import Brand from './Brand';
import FooterLinks from './FooterLinks';
import FooterOffice from './FooterOffice';

const QUICK = [['/', 'dashboard'], ['/committees', 'committees'], ['/meetings', 'meetings'], ['/decisions', 'decisions'], ['/documents', 'documents']];
const MODULES = [['/handover', 'handover'], ['/departments', 'departments'], ['/reports', 'reports'], ['/admin', 'admin']];

export default function Footer() {
  const { t } = useT();
  const { user } = useAuth();
  const isMember = user.role === 'member';
  return (
    <footer className="bg-linear-to-br from-deep to-[#061f3c] text-white">
      <div className={`grid gap-8 px-6 py-9 sm:grid-cols-2 ${isMember ? 'xl:grid-cols-[1.3fr_1fr_1.4fr]' : 'xl:grid-cols-[1.3fr_1fr_1fr_1.4fr]'}`}>
        <Brand />
        <FooterLinks title={t('footer.quick')} links={QUICK} />
        {!isMember && <FooterLinks title={t('footer.modules')} links={MODULES} />}
        <FooterOffice />
      </div>
    </footer>
  );
}
