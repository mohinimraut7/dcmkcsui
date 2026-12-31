import { Search } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { api } from '../../app/api';
import { useDebounced } from '../../hooks/useDebounced';
import { useT } from '../../i18n/useT';
import SearchResults from './SearchResults';

export default function GlobalSearch() {
  const { t } = useT();
  const [text, setText] = useState('');
  const { key } = useLocation();
  const q = useDebounced(text.trim());
  const ready = q.length > 1 && text;
  const { data } = api.useSearchQuery({ q }, { skip: !ready });
  useEffect(() => setText(''), [key]);
  return (
    <div className="relative order-last w-full md:order-none md:mx-2 md:w-auto md:max-w-xl md:flex-1" onKeyDown={(e) => e.key === 'Escape' && setText('')}>
      <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" aria-hidden />
      <input type="search" value={text} onChange={(e) => setText(e.target.value)} placeholder={t('nav.search')} aria-label={t('nav.search')}
        className="field rounded-full! border-line! py-2! pl-11! text-sm!" />
      {ready && data && <SearchResults data={data} />}
    </div>
  );
}
