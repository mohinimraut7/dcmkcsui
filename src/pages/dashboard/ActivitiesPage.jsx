import { api } from '../../app/api';
import Card from '../../components/ui/Card';
import PageHeader from '../../components/ui/PageHeader';
import Pager from '../../components/ui/Pager';
import Result from '../../components/ui/Result';
import { useFilters } from '../../hooks/useFilters';
import { useT } from '../../i18n/useT';
import ActivityList from './ActivityList';

export default function ActivitiesPage() {
  const { t } = useT();
  const [filters, setFilter] = useFilters();
  const query = api.useActivitiesQuery({ page: filters.page, limit: 20 });
  return (
    <>
      <PageHeader title={t('dash.recent')} />
      <Result query={query} empty={t('dash.noActivity')}>
        {(data) => <><Card className="px-5 pb-5 pt-1"><ActivityList items={data.items} /></Card><Pager data={data} onPage={(p) => setFilter('page', p)} /></>}
      </Result>
    </>
  );
}
