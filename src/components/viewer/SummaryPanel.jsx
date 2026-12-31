import { Sparkles } from 'lucide-react';
import { useAiSummary } from '../../hooks/useAiSummary';
import { useT } from '../../i18n/useT';
import SummaryBody from './SummaryBody';
import SummarySkeleton from './SummarySkeleton';

export default function SummaryPanel({ file, blob, failed }) {
  const { t } = useT();
  const { data, error } = useAiSummary(file, blob);
  const problem = error || failed ? 'ai.error' : data?.empty && 'ai.noText';
  return (
    <aside aria-label={t('ai.button')} className="order-first max-h-[50%] w-full shrink-0 overflow-y-auto border-b border-line bg-white lg:order-none lg:max-h-none lg:w-[26rem] lg:border-b-0 lg:border-l">
      <div className="sticky top-0 flex items-center gap-3 border-b border-line bg-white px-5 py-3">
        <span className="grid size-9 place-items-center rounded-lg bg-gold-soft text-navy"><Sparkles size={17} aria-hidden /></span>
        <h3 className="flex-1 font-bold">{t('ai.button')}</h3>
        {data && !data.empty && <span className="rounded-full bg-cream px-2.5 py-1 text-xs font-semibold text-muted">{t(`ai.${data.engine}`)}</span>}
      </div>
      {problem && <p className="p-5 text-sm text-muted">{t(problem)}</p>}
      {!problem && !data && <SummarySkeleton />}
      {!problem && data && <SummaryBody data={data} />}
    </aside>
  );
}
