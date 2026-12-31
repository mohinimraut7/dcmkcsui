import Card from '../../components/ui/Card';
import FileLink from '../../components/ui/FileLink';
import { useT } from '../../i18n/useT';
import { formatDateTime } from '../../lib/format';

export default function UpdateList({ updates }) {
  const { t, pick, lang } = useT();
  return (
    <Card className="p-6">
      <h2 className="mb-4 font-bold">{t('update.history')}</h2>
      {!updates.length && <p className="text-sm text-muted">{t('task.noUpdate')}</p>}
      <ol className="divide-y divide-line">
        {updates.toReversed().map((u) => (
          <li key={u._id} className="space-y-1.5 py-4 first:pt-0 last:pb-0">
            <p className="text-[13px] text-muted"><strong className="text-ink">{pick(u.by?.name)}</strong>, {formatDateTime(u.at, lang)}</p>
            <p className="whitespace-pre-line">{pick(u.text)}</p>
            <FileLink file={u.file} />
          </li>
        ))}
      </ol>
    </Card>
  );
}
