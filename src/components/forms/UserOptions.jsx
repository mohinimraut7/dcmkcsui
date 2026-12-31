import { useT } from '../../i18n/useT';

export default function UserOptions({ users, onChoose }) {
  const { t, pick } = useT();
  return (
    <ul className="absolute inset-x-0 z-20 mt-1 max-h-60 overflow-y-auto rounded-lg border border-line bg-white py-1 shadow-xl">
      {!users.length && <li className="px-3 py-2 text-sm text-muted">{t('common.nobodyFound')}</li>}
      {users.map((user) => (
        <li key={user._id}>
          <button type="button" onClick={() => onChoose(user)} className="block w-full px-3 py-2 text-left text-sm hover:bg-cream">
            <span className="font-semibold">{pick(user.name)}</span>
            <span className="block text-[13px] text-muted">{pick(user.position)}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}
