import { api } from '../../app/api';
import FormActions from '../../components/forms/FormActions';
import PdfField from '../../components/forms/PdfField';
import SelectField from '../../components/forms/SelectField';
import Modal from '../../components/ui/Modal';
import { DOC_TYPES } from '../../config/options';
import { useAction } from '../../hooks/useAction';
import { useT } from '../../i18n/useT';
import { readForm, toFormData } from '../../lib/forms';

export default function DocumentForm({ onClose }) {
  const { t, pick } = useT();
  const { data = [] } = api.useCommitteeOptionsQuery();
  const [save, saving] = useAction(api.useAddDocumentMutation, 'doc.saved');
  const submit = async (event) => {
    if (await save({ body: toFormData(readForm(event)) })) onClose();
  };
  return (
    <Modal title={t('doc.add')} onClose={onClose}>
      <form onSubmit={submit} className="space-y-4">
        <SelectField name="committee" label={t('committee.one')} placeholder={t('common.choose')} options={data.map((c) => [c._id, pick(c.name)])} required />
        <SelectField name="type" label={t('doc.type')} options={DOC_TYPES.map((d) => [d, t(`docType.${d}`)])} required />
        <PdfField name="file" label={t('doc.file')} required />
        <FormActions saving={saving} onCancel={onClose} label={t('doc.add')} />
      </form>
    </Modal>
  );
}
