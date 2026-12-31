import { useState } from 'react';
import BilingualField from '../../components/forms/BilingualField';
import FormActions from '../../components/forms/FormActions';
import UserPicker from '../../components/forms/UserPicker';
import { useT } from '../../i18n/useT';
import { inLanguage, readForm } from '../../lib/forms';
import MemberRole from './MemberRole';

export default function ExistingMember({ onSave, saving, onCancel }) {
  const text = useT();
  const { t, pick } = text;
  const [user, setUser] = useState(null);
  const submit = (event) => {
    const { type, isSecretary, position } = readForm(event);
    onSave({ user: user._id, type, isSecretary: Boolean(isSecretary), position: position === pick(user.position) ? user.position : inLanguage(position, text) });
  };
  return (
    <form onSubmit={submit} className="space-y-4">
      <UserPicker label={t('common.name')} role="member" onPick={setUser} />
      {user && <BilingualField key={user._id} name="position" label={t('common.position')} value={user.position} required />}
      <MemberRole />
      <FormActions saving={saving} disabled={!user} onCancel={onCancel} label={t('member.add')} />
    </form>
  );
}
