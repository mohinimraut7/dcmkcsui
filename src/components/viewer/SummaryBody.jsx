import { useT } from '../../i18n/useT';

const Facts = ({ title, list }) => list?.length > 0 && <p className="text-sm"><span className="font-semibold">{title}:</span> {list.join(', ')}</p>;

export default function SummaryBody({ data }) {
  const { t, pick } = useT();
  const text = pick(data.text);
  const topics = data.topics?.map((key) => t(`ai.topic.${key}`)).join(', ');
  return (
    <div className="space-y-4 p-5">
      {text && <p className="whitespace-pre-line leading-relaxed">{text}</p>}
      {topics && <p className="text-sm text-muted">{t('ai.about', { pages: data.pages, topics })}</p>}
      {data.subjects > 0 && <p className="font-semibold">{t('ai.subjects', { n: data.subjects })}</p>}
      {data.points && <ul className="list-disc space-y-2 pl-5 leading-relaxed marker:text-gold">{data.points.map((point) => <li key={point}>{point}</li>)}</ul>}
      {data.more > 0 && <p className="text-sm text-muted">{t('ai.more', { n: data.more })}</p>}
      <Facts title={t('ai.amounts')} list={data.amounts} />
      <Facts title={t('ai.dates')} list={data.dates} />
      {data.read < data.pages && <p className="text-sm text-amber-ink">{t('ai.partly', { read: data.read, pages: data.pages })}</p>}
      <p className="border-t border-line pt-3 text-[13px] text-muted">{t('ai.disclaimer')}</p>
    </div>
  );
}
