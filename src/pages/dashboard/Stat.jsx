import { Link } from 'react-router-dom';

export default function Stat({ icon: Icon, tone = 'text-navy', value, label, note, to }) {
  return (
    <Link to={to} className="group flex items-center gap-3 px-4 py-2 sm:gap-4 sm:px-5">
      <Icon size={32} className={`shrink-0 ${tone}`} aria-hidden />
      <span>
        <span className="block font-serif text-3xl font-bold leading-none text-navy">{String(value).padStart(2, '0')}</span>
        <span className="mt-1 block text-[13px] font-semibold leading-snug group-hover:underline">{label}</span>
        {note && <span className="block text-xs text-muted">{note}</span>}
      </span>
    </Link>
  );
}
