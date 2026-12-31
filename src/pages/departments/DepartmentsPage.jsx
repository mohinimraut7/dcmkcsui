import { api } from '../../app/api';
import PageHeader from '../../components/ui/PageHeader';
import Result from '../../components/ui/Result';
import { useT } from '../../i18n/useT';
import DepartmentCard from './DepartmentCard';

export default function DepartmentsPage() {
  const { t } = useT();
  const query = api.useReportQuery('departments');
  return (
    <>
      <PageHeader title={t('nav.departments')} note={t('departments.note')} />
      <Result query={query} empty={t('departments.empty')}>
        {(rows) => <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{rows.map((d) => <DepartmentCard key={d.name} department={d} />)}</div>}
      </Result>
    </>
  );
}
