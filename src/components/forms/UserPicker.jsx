import { useState } from 'react';
import { api } from '../../app/api';
import { useDebounced } from '../../hooks/useDebounced';
import { useT } from '../../i18n/useT';
import Field from './Field';
import UserOptions from './UserOptions';

// Type a name, then choose the person from the list.
export default function UserPicker({ label, name, onPick, role }) {
  const { t, pick } = useT();
  const [text, setText] = useState('');
  const [chosen, setChosen] = useState(null);
  const q = useDebounced(text);
  const { data } = api.useUsersQuery({ q, limit: 6, active: true, role }, { skip: q.length < 2 || Boolean(chosen) });
  const choose = (user) => { setChosen(user); setText(user ? pick(user.name) : ''); onPick?.(user); };
  const type = (e) => { if (chosen) { setChosen(null); onPick?.(null); } setText(e.target.value); };
  return (
    <div className="relative">
      <Field label={label} value={text} onChange={type} placeholder={t('common.typeName')} autoComplete="off" required />
      <input type="hidden" name={name} value={chosen?._id ?? ''} />
      {!chosen && q.length > 1 && data && <UserOptions users={data.items} onChoose={choose} />}
    </div>
  );
}
