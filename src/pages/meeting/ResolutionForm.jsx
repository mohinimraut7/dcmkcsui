import { useRef } from 'react';
import { api } from '../../app/api';
import Field from '../../components/forms/Field';
import FormActions from '../../components/forms/FormActions';
import SelectField from '../../components/forms/SelectField';
import Card from '../../components/ui/Card';
import { useAction } from '../../hooks/useAction';
import { useT } from '../../i18n/useT';
import { readForm } from '../../lib/forms';

export default function ResolutionForm({ meeting }) {
  const { t } = useT();
  const form = useRef(null);
  const [add, saving] = useAction(api.useAddResolutionMutation, 'resolution.added');
  const submit = async (event) => {
    if (await add({ id: meeting._id, body: readForm(event) })) form.current.reset();
  };
  return (
    <Card className="p-5">
      <h2 className="mb-4 font-bold">{t('resolution.add')}</h2>
      <form ref={form} onSubmit={submit} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-[2fr_1fr]">
          <Field name="title" label={t('resolution.title')} maxLength={500} required />
          <SelectField name="decision" label={t('resolution.decision')} options={['approved', 'rejected'].map((d) => [d, t(`resolution.${d}`)])} />
        </div>
        <Field as="textarea" rows="2" name="detail" label={t('resolution.detail')} />
        <FormActions saving={saving} label={t('resolution.add')} />
      </form>
    </Card>
  );
}
