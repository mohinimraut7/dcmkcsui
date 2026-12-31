import { useT } from '../../i18n/useT';
import Button from '../ui/Button';

const Line = ({ label, value }) => (
  <div className="flex items-center justify-between gap-4 py-1.5"><dt className="text-sm text-muted">{label}</dt><dd className="select-all text-lg font-bold">{value}</dd></div>
);

// Shows a new login once. The password cannot be read again later.
export default function Credentials({ userId, password, onDone }) {
  const { t } = useT();
  return (
    <div>
      <p className="mb-3 text-sm">{t('admin.credentialsNote')}</p>
      <dl className="rounded-lg border border-gold/50 bg-cream px-4 py-2">
        <Line label={t('login.userId')} value={userId} />
        <Line label={t('login.password')} value={password} />
      </dl>
      <div className="mt-4 flex justify-end"><Button onClick={onDone}>{t('common.done')}</Button></div>
    </div>
  );
}
