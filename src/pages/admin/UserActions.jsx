import { useState } from 'react';
import { api } from '../../app/api';
import Credentials from '../../components/forms/Credentials';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import { useAction } from '../../hooks/useAction';
import { useT } from '../../i18n/useT';

export default function UserActions({ user }) {
  const { t } = useT();
  const [login, setLogin] = useState(null);
  const [reset, resetting] = useAction(api.useResetPasswordMutation, 'admin.resetDone');
  const [setActive, busy] = useAction(api.useSetActiveMutation, 'admin.saved');
  return (
    <div className="flex flex-wrap justify-end gap-2 md:justify-start">
      <Button look="light" size="sm" disabled={resetting} onClick={async () => setLogin(await reset({ id: user._id }))}>{t('admin.reset')}</Button>
      <Button look={user.active ? 'danger' : 'light'} size="sm" disabled={busy} onClick={() => setActive({ id: user._id, body: { active: !user.active } })}>{t(user.active ? 'admin.disable' : 'admin.enable')}</Button>
      {login && <Modal title={t('admin.newPassword')} onClose={() => setLogin(null)}><Credentials {...login} onDone={() => setLogin(null)} /></Modal>}
    </div>
  );
}
