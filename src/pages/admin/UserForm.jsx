import { useState } from 'react';
import { api } from '../../app/api';
import Credentials from '../../components/forms/Credentials';
import FormActions from '../../components/forms/FormActions';
import Modal from '../../components/ui/Modal';
import { useAction } from '../../hooks/useAction';
import { useT } from '../../i18n/useT';
import { inLanguage, readForm } from '../../lib/forms';
import UserFields from './UserFields';

export default function UserForm({ onClose }) {
  const text = useT();
  const { t } = text;
  const [login, setLogin] = useState(null);
  const [add, saving] = useAction(api.useAddUserMutation, 'admin.added');
  const submit = async (event) => {
    const { role, userId, department, phone, name, position } = readForm(event);
    setLogin(await add({ body: { role, userId, department, phone, name: inLanguage(name, text), position: inLanguage(position, text) } }));
  };
  return (
    <Modal title={t('admin.add')} onClose={onClose}>
      {login ? <Credentials {...login} onDone={onClose} /> : (
        <form onSubmit={submit} className="space-y-4"><UserFields /><FormActions saving={saving} onCancel={onClose} label={t('admin.add')} /></form>
      )}
    </Modal>
  );
}
