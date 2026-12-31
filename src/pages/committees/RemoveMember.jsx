import { useState } from 'react';
import { api } from '../../app/api';
import Button from '../../components/ui/Button';
import { useAction } from '../../hooks/useAction';
import { useT } from '../../i18n/useT';

// Asks once more in place before removing.
export default function RemoveMember({ committee, member }) {
  const { t } = useT();
  const [sure, setSure] = useState(false);
  const [remove, busy] = useAction(api.useRemoveMemberMutation, 'member.removed');
  if (!sure) return <Button look="light" size="sm" onClick={() => setSure(true)}>{t('member.remove')}</Button>;
  return (
    <div className="flex justify-end gap-2 md:justify-start">
      <Button look="danger" size="sm" disabled={busy} onClick={() => remove({ id: committee._id, sub: member.user._id })}>{t('member.confirm')}</Button>
      <Button look="light" size="sm" onClick={() => setSure(false)}>{t('common.cancel')}</Button>
    </div>
  );
}
