import { Upload } from 'lucide-react';
import { useState } from 'react';
import { api } from '../../app/api';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import PageHeader from '../../components/ui/PageHeader';
import Pager from '../../components/ui/Pager';
import Result from '../../components/ui/Result';
import { useAuth } from '../../context/AuthContext';
import { useFilters } from '../../hooks/useFilters';
import { useT } from '../../i18n/useT';
import DocumentFilters from './DocumentFilters';
import DocumentForm from './DocumentForm';
import DocumentRow from './DocumentRow';

export default function DocumentsPage() {
  const { t } = useT();
  const { user } = useAuth();
  const [filters, setFilter] = useFilters();
  const [adding, setAdding] = useState(false);
  const query = api.useDocumentsQuery({ ...filters, limit: 15 });
  return (
    <>
      <PageHeader title={t('doc.title')} note={t('doc.note')}>{user.role !== 'member' && <Button icon={Upload} onClick={() => setAdding(true)}>{t('doc.add')}</Button>}</PageHeader>
      <DocumentFilters filters={filters} setFilter={setFilter} />
      <Result query={query} empty={t('doc.empty')}>
        {(data) => <><Card as="ul" className="divide-y divide-line">{data.items.map((d) => <DocumentRow key={d._id} doc={d} />)}</Card><Pager data={data} onPage={(p) => setFilter('page', p)} /></>}
      </Result>
      {adding && <DocumentForm onClose={() => setAdding(false)} />}
    </>
  );
}
