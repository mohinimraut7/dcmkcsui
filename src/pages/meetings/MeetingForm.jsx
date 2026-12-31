import { useNavigate } from 'react-router-dom';
import { api } from '../../app/api';
import FormActions from '../../components/forms/FormActions';
import Modal from '../../components/ui/Modal';
import { useAction } from '../../hooks/useAction';
import { useT } from '../../i18n/useT';
import { fromInputDate } from '../../lib/format';
import { readForm, toFormData, unlessEdited } from '../../lib/forms';
import MeetingFields from './MeetingFields';

export default function MeetingForm({ meeting, committeeId, onClose }) {
  const { t, pick } = useT();
  const navigate = useNavigate();
  const mutation = meeting ? api.useUpdateMeetingMutation : api.useCreateMeetingMutation;
  const [save, saving] = useAction(mutation, 'meeting.saved');
  const submit = async (event) => {
    const data = readForm(event);
    const kept = { title: unlessEdited(data.title, meeting?.title, pick), venue: unlessEdited(data.venue, meeting?.venue, pick) };
    const saved = await save({ id: meeting?._id, body: toFormData({ ...data, ...kept, startsAt: fromInputDate(data.startsAt) }) });
    if (saved) { onClose(); navigate(`/meetings/${saved._id}`); }
  };
  return (
    <Modal title={t(meeting ? 'meeting.edit' : 'meeting.add')} onClose={onClose}>
      <form onSubmit={submit} className="space-y-4">
        <MeetingFields meeting={meeting} committeeId={committeeId} />
        <FormActions saving={saving} onCancel={onClose} label={t(meeting ? 'meeting.save' : 'meeting.create')} />
      </form>
    </Modal>
  );
}
