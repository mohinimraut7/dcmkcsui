import { useNavigate } from 'react-router-dom';
import { api } from '../../app/api';
import Field from '../../components/forms/Field';
import FormActions from '../../components/forms/FormActions';
import Card from '../../components/ui/Card';
import PageHeader from '../../components/ui/PageHeader';
import { useAction } from '../../hooks/useAction';
import { useT } from '../../i18n/useT';
import { readForm } from '../../lib/forms';

export default function PasswordPage() {
  const { t } = useT();
  const navigate = useNavigate();
  const [save, saving] = useAction(api.useChangePasswordMutation, 'login.passwordChanged');
  const submit = async (event) => { if (await save({ body: readForm(event) })) navigate('/'); };
  return (
    <div className="mx-auto max-w-lg">
      <PageHeader title={t('login.changePassword')} />
      <Card className="p-6">
        <form onSubmit={submit} className="space-y-4">
          <Field type="password" name="current" label={t('login.current')} autoComplete="current-password" required />
          <Field type="password" name="next" label={t('login.next')} hint={t('login.nextHint')} minLength={8} maxLength={72} autoComplete="new-password" required />
          <FormActions saving={saving} label={t('login.changePassword')} />
        </form>
      </Card>
    </div>
  );
}
