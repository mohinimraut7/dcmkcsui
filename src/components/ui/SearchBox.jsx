import { Search } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useDebounced } from '../../hooks/useDebounced';

export default function SearchBox({ value = '', onChange, placeholder }) {
  const [text, setText] = useState(value);
  const settled = useDebounced(text);
  useEffect(() => { if (settled !== value) onChange(settled); }, [settled]); // eslint-disable-line
  return (
    <div className="relative min-w-0 flex-1 basis-60">
      <Search size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" aria-hidden />
      <input type="search" value={text} onChange={(e) => setText(e.target.value)} placeholder={placeholder} aria-label={placeholder} className="field pl-10!" />
    </div>
  );
}
