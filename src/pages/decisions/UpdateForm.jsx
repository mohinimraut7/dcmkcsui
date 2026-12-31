import { useRef } from 'react';
import { api } from '../../app/api';
import Field from '../../components/forms/Field';
import FormActions from '../../components/forms/FormActions';
import PdfField from '../../components/forms/PdfField';
import Card from '../../components/ui/Card';
import { useAction } from '../../hooks/useAction';
import { useT } from '../../i18n/useT';
import { readForm, toFormData } from '../../lib/forms';

export default function UpdateForm({ task }) {
  const { t } = useT();
  const form = useRef(null);
  const [send, saving] = useAction(api.useAddUpdateMutation, 'update.sent');
  const submit = async (event) => {
    if (await send({ id: task._id, body: toFormData(readForm(event)) })) form.current?.reset();
  };
  return (
    <Card className="p-6">
      <h2 className="mb-4 font-bold">{t('update.add')}</h2>
      <form ref={form} onSubmit={submit} className="space-y-4">
        <Field as="textarea" rows="4" name="text" label={t('update.text')} maxLength={5000} required />
        <PdfField name="file" label={t('update.file')} />
        <label className="flex items-center gap-2.5 text-sm font-medium"><input type="checkbox" name="done" value="true" className="size-4 accent-navy" />{t('update.done')}</label>
        <FormActions saving={saving} label={t('update.send')} />
      </form>
    </Card>
  );
}
