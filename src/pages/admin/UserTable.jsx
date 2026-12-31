import Badge from '../../components/ui/Badge';
import Table from '../../components/ui/Table';
import { useAuth } from '../../context/AuthContext';
import { useT } from '../../i18n/useT';
import UserActions from './UserActions';

export default function UserTable({ users }) {
  const { t, pick, dept } = useT();
  const { user: me } = useAuth();
  const canManage = (u) => u._id !== me._id && (me.role === 'superadmin' || u.role === 'member');
  const columns = [
    { key: 'name', label: t('common.name'), render: (u) => <><strong>{pick(u.name)}</strong><span className="block text-[13px] text-muted">{pick(u.position)}</span></> },
    { key: 'userId', label: t('login.userId') },
    { key: 'role', label: t('admin.role'), render: (u) => t(`role.${u.role}`) },
    { key: 'department', label: t('common.department'), render: (u) => dept(u.department) },
    { key: 'active', label: t('task.status'), render: (u) => <Badge tone={u.active ? 'green' : 'plain'}>{t(u.active ? 'admin.active' : 'admin.inactive')}</Badge> },
    { key: 'actions', label: '', render: (u) => canManage(u) && <UserActions user={u} /> },
  ];
  return <Table columns={columns} rows={users} />;
}
