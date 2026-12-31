import { CalendarPlus } from 'lucide-react';
import { useState } from 'react';
import Button from '../../components/ui/Button';
import PageHeader from '../../components/ui/PageHeader';
import Tabs from '../../components/ui/Tabs';
import { useAuth } from '../../context/AuthContext';
import { useFilters } from '../../hooks/useFilters';
import { useT } from '../../i18n/useT';
import CycleGrid from './CycleGrid';
import MeetingForm from './MeetingForm';
import MeetingGrid from './MeetingGrid';

export default function MeetingsPage() {
  const { t } = useT();
  const { user, isCollector } = useAuth();
  const [filters, setFilter] = useFilters();
  const [form, setForm] = useState(null);
  const view = filters.view ?? 'cycles';
  const views = ['cycles', 'upcoming', ...(user.role === 'member' ? [] : ['draft', 'to_record']), 'completed', 'all'];
  const Grid = view === 'cycles' ? CycleGrid : MeetingGrid;
  return (
    <>
      <PageHeader title={t('meeting.title')} note={t('meeting.note')}>{isCollector && <Button icon={CalendarPlus} onClick={() => setForm({})}>{t('meeting.add')}</Button>}</PageHeader>
      <Tabs label={t('meeting.title')} active={view} onChange={(v) => setFilter('view', v)} tabs={views.map((v) => [v, t(`meetingView.${v}`)])} />
      <Grid key={view} filters={filters} setFilter={setFilter} onPlan={(committeeId) => setForm({ committeeId })} />
      {form && <MeetingForm {...form} onClose={() => setForm(null)} />}
    </>
  );
}
