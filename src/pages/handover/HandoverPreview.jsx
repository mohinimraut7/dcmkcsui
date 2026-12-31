import { api } from '../../app/api';
import { useT } from '../../i18n/useT';
import { formatDate } from '../../lib/format';

const List = ({ title, items }) => (
  <div><h3 className="mb-2 text-sm font-bold">{title}</h3><ul className="max-h-48 list-disc space-y-1 overflow-y-auto pl-5 text-sm">{items.map(([key, text]) => <li key={key}>{text}</li>)}</ul></div>
);

// Shows what will move before it is moved.
export default function HandoverPreview({ user }) {
  const { t, pick, lang } = useT();
  const { data } = api.useHandoverPreviewQuery(user._id);
  if (!data) return null;
  return (
    <div className="grid gap-5 rounded-lg border border-gold/50 bg-cream p-4 md:grid-cols-2">
      <List title={t('handover.committees', { n: data.committees.length })} items={data.committees.map((c) => [c._id, pick(c.name)])} />
      <List title={t('handover.tasks', { n: data.tasks.length })} items={data.tasks.map((x) => [x._id, `${pick(x.title)} (${formatDate(x.deadline, lang)})`])} />
    </div>
  );
}
