import { useT } from '../../i18n/useT';
import { timeAgo } from '../../lib/format';

export default function ActivityList({ items }) {
  const { t, pick, lang } = useT();
  return (
    <ol className="mt-4">
      {items.map((item) => (
        <li key={item._id} className="relative border-l-2 border-gold/40 pb-4 pl-5 last:pb-0">
          <span className="absolute -left-[7px] top-1 size-3 rounded-full border-2 border-gold bg-white" aria-hidden />
          <div className="flex justify-between gap-3 text-sm">
            <p className="font-semibold leading-snug">{t(`activity.${item.type}`, item.data)}</p>
            <time dateTime={item.createdAt} className="shrink-0 text-xs text-muted">{timeAgo(item.createdAt, lang)}</time>
          </div>
          <p className="text-[13px] text-muted">{pick(item.actor?.name)}</p>
        </li>
      ))}
    </ol>
  );
}
