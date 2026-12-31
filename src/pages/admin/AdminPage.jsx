import { UserPlus } from 'lucide-react';
import { useState } from 'react';
import { api } from '../../app/api';
import Button from '../../components/ui/Button';
import PageHeader from '../../components/ui/PageHeader';
import Pager from '../../components/ui/Pager';
import Result from '../../components/ui/Result';
import { useFilters } from '../../hooks/useFilters';
import { useT } from '../../i18n/useT';
import UserFilters from './UserFilters';
import UserForm from './UserForm';
import UserTable from './UserTable';

export default function AdminPage() {
  const { t } = useT();
  const [filters, setFilter] = useFilters();
  const [adding, setAdding] = useState(false);
  const query = api.useUsersQuery({ ...filters, limit: 15 });
  return (
    <>
      <PageHeader title={t('nav.admin')} note={t('admin.note')}><Button icon={UserPlus} onClick={() => setAdding(true)}>{t('admin.add')}</Button></PageHeader>
      <UserFilters filters={filters} setFilter={setFilter} />
      <Result query={query} empty={t('common.nobodyFound')}>{(data) => <><UserTable users={data.items} /><Pager data={data} onPage={(p) => setFilter('page', p)} /></>}</Result>
      {adding && <UserForm onClose={() => setAdding(false)} />}
    </>
  );
}
