import { Bell } from 'lucide-react';
import { api } from '../../app/api';
import { useT } from '../../i18n/useT';
import Dropdown from './Dropdown';
import NotificationList from './NotificationList';

const Icon = ({ unread }) => (
  <>
    <Bell size={19} aria-hidden />
    {unread > 0 && <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-red-600 px-1 text-[11px] font-bold text-white">{Math.min(unread, 99)}</span>}
  </>
);

export default function NotificationBell() {
  const { t } = useT();
  const { data } = api.useNotificationsQuery(undefined, { pollingInterval: 60000 });
  return (
    <Dropdown button={<Icon unread={data?.unread} />} label={t('notif.title')} panelClass="w-[min(23rem,calc(100vw-2rem))] max-sm:-right-28"
      className="relative grid size-10 place-items-center rounded-full border border-line bg-white text-navy">
      <NotificationList items={data?.items ?? []} unread={data?.unread} />
    </Dropdown>
  );
}
