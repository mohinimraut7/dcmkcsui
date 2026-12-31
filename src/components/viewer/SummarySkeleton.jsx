import { useT } from '../../i18n/useT';

export default function SummarySkeleton() {
  const { t } = useT();
  return (
    <div role="status" className="space-y-3 p-5">
      <p className="text-sm text-muted">{t('ai.reading')}</p>
      {['w-11/12', 'w-full', 'w-3/4', 'w-5/6'].map((width) => <div key={width} className={`h-3 animate-pulse rounded-full bg-line ${width}`} />)}
    </div>
  );
}
