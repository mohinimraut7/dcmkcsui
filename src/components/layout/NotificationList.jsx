import { Link } from 'react-router-dom';
import { api } from '../../app/api';
import { useT } from '../../i18n/useT';
import { timeAgo } from '../../lib/format';

const Item = ({ item, onRead }) => {
  const { t, lang } = useT();
  return (
    <Link to={item.link || '/'} onClick={() => onRead({ id: undefined, body: { id: item._id } })} className={`block border-t border-line px-4 py-3 text-sm hover:bg-cream ${item.read ? '' : 'bg-[#fdf6e4] font-medium'}`}>
      {t(`notif.${item.type}`, item.data)}
      <span className="mt-0.5 block text-xs font-normal text-muted">{timeAgo(item.createdAt, lang)}</span>
    </Link>
  );
};

export default function NotificationList({ items, unread }) {
  const { t } = useT();
  const [markRead] = api.useMarkReadMutation();
  return (
    <div className="max-h-[70dvh] overflow-y-auto">
      <div className="flex items-center justify-between px-4 py-3">
        <h2 className="font-bold">{t('notif.title')}</h2>
        {unread > 0 && <button type="button" onClick={() => markRead()} className="text-[13px] font-semibold text-navy hover:underline">{t('notif.readAll')}</button>}
      </div>
      {!items.length && <p className="border-t border-line px-4 py-6 text-center text-sm text-muted">{t('notif.empty')}</p>}
      {items.map((item) => <Item key={item._id} item={item} onRead={markRead} />)}
    </div>
  );
}
