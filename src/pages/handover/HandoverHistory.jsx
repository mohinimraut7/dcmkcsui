import { api } from '../../app/api';
import Result from '../../components/ui/Result';
import Table from '../../components/ui/Table';
import { useT } from '../../i18n/useT';
import { formatDate } from '../../lib/format';

export default function HandoverHistory() {
  const { t, pick, lang } = useT();
  const query = api.useHandoversQuery();
  const columns = [
    { key: 'from', label: t('handover.from'), render: (h) => <strong>{pick(h.from?.name)}</strong> },
    { key: 'to', label: t('handover.to'), render: (h) => pick(h.to?.name) },
    { key: 'date', label: t('meeting.date'), render: (h) => formatDate(h.createdAt, lang) },
    { key: 'moved', label: t('handover.moved'), render: (h) => t('handover.movedCount', { c: h.committees, n: h.tasks }) },
    { key: 'note', label: t('handover.text'), render: (h) => <span className="whitespace-pre-line">{pick(h.note)}</span> },
  ];
  return (
    <section>
      <h2 className="mb-3 text-lg font-bold">{t('handover.history')}</h2>
      <Result query={query} empty={t('handover.empty')}>{(rows) => <Table columns={columns} rows={rows} />}</Result>
    </section>
  );
}
