import { api } from '../../app/api';
import FormActions from '../../components/forms/FormActions';
import PdfField from '../../components/forms/PdfField';
import FileLink from '../../components/ui/FileLink';
import Modal from '../../components/ui/Modal';
import { useAction } from '../../hooks/useAction';
import { useT } from '../../i18n/useT';
import { readForm, toFormData } from '../../lib/forms';

export default function PublishForm({ meeting, onClose }) {
  const { t } = useT();
  const [publish, saving] = useAction(api.usePublishAgendaMutation, 'meeting.publishedToast');
  const submit = async (event) => {
    if (await publish({ id: meeting._id, body: toFormData(readForm(event)) })) onClose();
  };
  return (
    <Modal title={t('meeting.publish')} onClose={onClose}>
      <form onSubmit={submit} className="space-y-4">
        <p className="text-sm">{t('meeting.publishNote')}</p>
        <FileLink file={meeting.agenda} />
        <PdfField name="agenda" label={t('meeting.finalPdf')} />
        <FormActions saving={saving} onCancel={onClose} label={t('meeting.publish')} />
      </form>
    </Modal>
  );
}
