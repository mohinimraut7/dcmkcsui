import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import { useT } from '../../i18n/useT';
import { roleHolder } from './members';

const Line = ({ label, value }) => <div className="flex justify-between gap-4 py-1 text-sm"><dt className="shrink-0 text-muted">{label}</dt><dd className="truncate text-right font-medium">{value}</dd></div>;

export default function CommitteeCard({ committee }) {
  const { t, pick, dept } = useT();
  const { compliance } = committee;
  return (
    <Card as="article" className="flex flex-col p-5">
      <div className="flex flex-wrap items-center justify-between gap-2"><Badge tone="blue">{t(`category.${committee.category}`)}</Badge><Badge>{t(`cadence.${committee.cadence}`)}</Badge></div>
      <h2 className="mt-4 text-lg font-bold leading-snug">{pick(committee.name)}</h2>
      <p className="mt-1 text-sm text-muted">{pick(committee.purpose)}</p>
      <dl className="mb-4 mt-auto pt-3">
        <div className="border-t border-line pt-3" />
        <Line label={t('committee.chair')} value={pick(roleHolder(committee, 'isChair')?.position)} />
        <Line label={t('committee.secretary')} value={pick(roleHolder(committee, 'isSecretary')?.position) || t('common.notSet')} />
        <Line label={t('common.department')} value={dept(committee.department)} />
      </dl>
      <div className="flex items-center justify-between gap-3 border-t border-line pt-4">
        <p className="text-sm">{compliance === null ? t('committee.noTasks') : <><strong className="text-xl">{compliance}%</strong> {t('committee.compliance')}</>}</p>
        <Button look="light" size="sm" to={`/committees/${committee._id}`}>{t('committee.details')}</Button>
      </div>
    </Card>
  );
}
