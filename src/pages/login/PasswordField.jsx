import { Eye, EyeOff, LockKeyhole } from 'lucide-react';
import { useState } from 'react';
import { useT } from '../../i18n/useT';
import IconField from './IconField';

export default function PasswordField() {
  const { t } = useT();
  const [shown, setShown] = useState(false);
  const Icon = shown ? EyeOff : Eye;
  const toggle = (
    <button type="button" onClick={() => setShown(!shown)} aria-label={t(shown ? 'login.hide' : 'login.show')} className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-2 text-navy"><Icon size={18} /></button>
  );
  return <IconField icon={LockKeyhole} type={shown ? 'text' : 'password'} name="password" placeholder={t('login.password')} aria-label={t('login.password')} autoComplete="current-password" end={toggle} required />;
}
