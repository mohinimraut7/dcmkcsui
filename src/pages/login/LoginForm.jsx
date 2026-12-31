import { ShieldCheck, UserRound } from 'lucide-react';
import { api } from '../../app/api';
import { ROLES } from '../../config/options';
import { useAuth } from '../../context/AuthContext';
import { useT } from '../../i18n/useT';
import { readForm } from '../../lib/forms';
import IconField from './IconField';
import PasswordField from './PasswordField';

export default function LoginForm() {
  const { t } = useT();
  const { signIn } = useAuth();
  const [login, { isLoading, error }] = api.useLoginMutation();
  const submit = async (event) => {
    const { data } = await login(readForm(event));
    if (data) signIn(data);
  };
  return (
    <form onSubmit={submit} className="space-y-4">
      <IconField icon={ShieldCheck} as="select" name="role" aria-label={t('login.role')} defaultValue="" required>
        <option value="" disabled>{t('login.role')}</option>
        {ROLES.map((role) => <option key={role} value={role}>{t(`role.${role}`)}</option>)}
      </IconField>
      <IconField icon={UserRound} name="userId" placeholder={t('login.userId')} aria-label={t('login.userId')} autoComplete="username" autoCapitalize="none" required />
      <PasswordField />
      {error && <p role="alert" className="rounded-lg bg-red-100 px-3 py-2 text-sm font-medium text-red-800">{t(`error.${error.data?.code ?? 'NETWORK'}`)}</p>}
      <button type="submit" disabled={isLoading} className="w-full rounded-lg bg-navy py-3 font-serif text-lg font-bold text-white hover:bg-[#0f3b6b]">{isLoading ? t('login.wait') : t('login.login')}</button>
    </form>
  );
}
