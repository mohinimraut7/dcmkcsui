import { History } from 'lucide-react';
import Card from '../../components/ui/Card';
import CardTitle from '../../components/ui/CardTitle';
import ViewAll from '../../components/ui/ViewAll';
import { useT } from '../../i18n/useT';
import ActivityList from './ActivityList';

export default function RecentActivities({ items }) {
  const { t } = useT();
  return (
    <Card className="p-5 md:max-xl:col-span-2">
      <CardTitle icon={History} title={t('dash.recent')}><ViewAll to="/activities" /></CardTitle>
      {items.length ? <ActivityList items={items} /> : <p className="mt-4 text-sm text-muted">{t('dash.noActivity')}</p>}
    </Card>
  );
}
