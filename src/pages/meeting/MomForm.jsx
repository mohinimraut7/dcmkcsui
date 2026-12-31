import { api } from '../../app/api';
import Field from '../../components/forms/Field';
import FormActions from '../../components/forms/FormActions';
import PdfField from '../../components/forms/PdfField';
import Card from '../../components/ui/Card';
import FileWithSummary from '../../components/viewer/FileWithSummary';
import { useAction } from '../../hooks/useAction';
import { useT } from '../../i18n/useT';
import { readForm, toFormData, unlessEdited } from '../../lib/forms';

export default function MomForm({ meeting }) {
  const { t, pick } = useT();
  const [save, saving] = useAction(api.useSaveMomMutation, 'mom.saved');
  const submit = (event) => {
    const data = readForm(event);
    return save({ id: meeting._id, body: toFormData({ ...data, text: unlessEdited(data.text, meeting.mom?.text, pick) }) });
  };
  return (
    <Card className="p-5">
      <form onSubmit={submit} className="space-y-4">
        <Field as="textarea" rows="10" name="text" label={t('mom.text')} defaultValue={pick(meeting.mom?.text)} hint={t('mom.hint')} />
        <FileWithSummary file={meeting.mom?.file} />
        <PdfField name="file" label={t('mom.file')} />
        <FormActions saving={saving} label={t('mom.save')} />
      </form>
    </Card>
  );
}
