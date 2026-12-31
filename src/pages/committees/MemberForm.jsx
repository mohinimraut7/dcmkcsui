import { useState } from 'react';
import { api } from '../../app/api';
import Credentials from '../../components/forms/Credentials';
import Modal from '../../components/ui/Modal';
import Tabs from '../../components/ui/Tabs';
import { useAction } from '../../hooks/useAction';
import { useT } from '../../i18n/useT';
import ExistingMember from './ExistingMember';
import NewMember from './NewMember';

export default function MemberForm({ committee, onClose }) {
  const { t } = useT();
  const [mode, setMode] = useState('new');
  const [login, setLogin] = useState(null);
  const [add, saving] = useAction(api.useAddMemberMutation, 'member.added');
  const save = async (body) => {
    const result = await add({ id: committee._id, body });
    if (result?.password) setLogin(result); else if (result) onClose();
  };
  const Form = mode === 'new' ? NewMember : ExistingMember;
  return (
    <Modal title={t('member.add')} onClose={onClose}>
      {login ? <Credentials {...login} onDone={onClose} /> : (
        <>
          <Tabs label={t('member.add')} active={mode} onChange={setMode} tabs={[['new', t('member.new')], ['existing', t('member.existing')]]} />
          <Form onSave={save} saving={saving} onCancel={onClose} />
        </>
      )}
    </Modal>
  );
}
