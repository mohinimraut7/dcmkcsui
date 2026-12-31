import { useNavigate } from 'react-router-dom';
import { api } from '../../app/api';
import FormActions from '../../components/forms/FormActions';
import Modal from '../../components/ui/Modal';
import { useAction } from '../../hooks/useAction';
import { useT } from '../../i18n/useT';
import { inLanguage, readForm } from '../../lib/forms';
import CommitteeFields from './CommitteeFields';

export default function CommitteeForm({ committee, onClose }) {
  const text = useT();
  const { t } = text;
  const navigate = useNavigate();
  const mutation = committee ? api.useUpdateCommitteeMutation : api.useCreateCommitteeMutation;
  const [save, saving] = useAction(mutation, 'committee.saved');
  const submit = async (event) => {
    const { category, cadence, department, name, purpose } = readForm(event);
    const body = { category, cadence, department, name: inLanguage(name, text, committee?.name), purpose: inLanguage(purpose, text, committee?.purpose) };
    const saved = await save({ id: committee?._id, body });
    if (saved) { onClose(); navigate(`/committees/${saved._id}`); }
  };
  return (
    <Modal title={t(committee ? 'committee.edit' : 'committee.add')} onClose={onClose}>
      <form onSubmit={submit} className="space-y-4">
        <CommitteeFields committee={committee} />
        <FormActions saving={saving} onCancel={onClose} label={t('committee.save')} />
      </form>
    </Modal>
  );
}
