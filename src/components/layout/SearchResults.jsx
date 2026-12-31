import { Link } from 'react-router-dom';
import { useT } from '../../i18n/useT';
import { fileUrl } from '../../lib/format';

const rowsOf = (data, { t, pick }) => [
  ...data.committees.map((c) => [`/committees/${c._id}`, pick(c.name), t('nav.committees')]),
  ...data.meetings.map((m) => [`/meetings/${m._id}`, `${pick(m.title)} (${m.number})`, t('nav.meetings')]),
  ...data.tasks.map((x) => [`/decisions/${x._id}`, pick(x.title), t('nav.decisions')]),
  ...data.documents.map((d) => [fileUrl(d.file), d.file.name, t('nav.documents')]),
];

export default function SearchResults({ data }) {
  const text = useT();
  const rows = rowsOf(data, text);
  const style = 'block px-4 py-2.5 text-sm hover:bg-cream';
  return (
    <div className="absolute inset-x-0 top-full z-30 mt-2 max-h-[60dvh] overflow-y-auto rounded-xl border border-line bg-white py-1 shadow-xl">
      {!rows.length && <p className="px-4 py-3 text-sm text-muted">{text.t('common.nothingFound')}</p>}
      {rows.map(([to, title, kind]) => {
        const body = <><span className="font-semibold">{title}</span><span className="block text-xs text-muted">{kind}</span></>;
        return to.startsWith('/api') ? <a key={to} href={to} target="_blank" rel="noreferrer" className={style}>{body}</a> : <Link key={to} to={to} className={style}>{body}</Link>;
      })}
    </div>
  );
}
