import { api } from '../../app/api';
import Field from '../../components/forms/Field';
import FormActions from '../../components/forms/FormActions';
import SelectField from '../../components/forms/SelectField';
import Modal from '../../components/ui/Modal';
import { useAction } from '../../hooks/useAction';
import { useT } from '../../i18n/useT';
import { fromInputDate } from '../../lib/format';
import { readForm, unlessEdited } from '../../lib/forms';

export default function TaskForm({ meeting, resolution, onClose }) {
  const { t, pick } = useT();
  const [create, saving] = useAction(api.useCreateTaskMutation, 'task.assigned');
  const people = meeting.committee.members.filter((m) => m.user && !m.isChair).map((m) => [m.user._id, `${pick(m.user.name)}, ${pick(m.position)}`]);
  const submit = async (event) => {
    const data = readForm(event);
    const body = { ...data, title: unlessEdited(data.title, resolution?.title, pick), meeting: meeting._id, resolution: resolution?._id, deadline: fromInputDate(`${data.deadline}T18:00`) };
    if (await create({ body })) onClose();
  };
  return (
    <Modal title={t('task.add')} onClose={onClose}>
      <form onSubmit={submit} className="space-y-4">
        <Field as="textarea" rows="2" name="title" label={t('task.work')} defaultValue={pick(resolution?.title)} maxLength={500} required />
        <SelectField name="assignee" label={t('task.to')} placeholder={t('common.choose')} options={[['all', t('task.wholeCommittee')], ...people]} hint={t('task.toHint')} required />
        <Field type="date" name="deadline" label={t('task.deadline')} required />
        <FormActions saving={saving} onCancel={onClose} label={t('task.add')} />
      </form>
    </Modal>
  );
}
