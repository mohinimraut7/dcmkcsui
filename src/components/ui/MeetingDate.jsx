import { CalendarDays } from 'lucide-react';
import { useT } from '../../i18n/useT';
import { formatDate, formatTime } from '../../lib/format';

// The meeting date is always bold and highlighted.
export default function MeetingDate({ value, large }) {
  const { lang } = useT();
  return (
    <span className={`inline-flex items-center gap-2 rounded-md bg-gold-soft font-extrabold text-navy ring-1 ring-gold/50 ${large ? 'px-4 py-2 text-lg' : 'px-2.5 py-1 text-sm'}`}>
      <CalendarDays size={large ? 20 : 15} aria-hidden />
      <time dateTime={value}>{formatDate(value, lang)}, {formatTime(value, lang)}</time>
    </span>
  );
}
