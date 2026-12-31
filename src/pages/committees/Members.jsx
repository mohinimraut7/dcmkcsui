import { UserPlus } from 'lucide-react';
import { useState } from 'react';
import Button from '../../components/ui/Button';
import Table from '../../components/ui/Table';
import { useAuth } from '../../context/AuthContext';
import { useT } from '../../i18n/useT';
import MemberForm from './MemberForm';
import RemoveMember from './RemoveMember';

const columnsFor = ({ t, pick, dept }, committee, isCollector) => [
  { key: 'name', label: t('common.name'), render: (m) => <strong>{pick(m.user?.name)}</strong> },
  { key: 'position', label: t('common.position'), render: (m) => pick(m.position) },
  { key: 'type', label: t('member.type'), render: (m) => t(m.isChair ? 'committee.chair' : m.isSecretary ? 'committee.secretary' : `memberType.${m.type}`) },
  { key: 'department', label: t('common.department'), render: (m) => dept(m.user?.department) },
  { key: 'phone', label: t('common.phone'), render: (m) => m.user?.phone || t('common.notSet') },
  ...(isCollector ? [{ key: 'action', label: '', render: (m) => !m.isChair && <RemoveMember committee={committee} member={m} /> }] : []),
];

export default function Members({ committee }) {
  const text = useT();
  const { isCollector } = useAuth();
  const [adding, setAdding] = useState(false);
  const rows = committee.members.map((m) => ({ ...m, id: m.user?._id }));
  return (
    <section>
      <div className="mb-3 flex items-center justify-between gap-3"><h2 className="text-lg font-bold">{text.t('member.title', { n: rows.length })}</h2>{isCollector && <Button icon={UserPlus} onClick={() => setAdding(true)}>{text.t('member.add')}</Button>}</div>
      <Table rows={rows} columns={columnsFor(text, committee, isCollector)} />
      {adding && <MemberForm committee={committee} onClose={() => setAdding(false)} />}
    </section>
  );
}
