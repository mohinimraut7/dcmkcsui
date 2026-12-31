import { useSearchParams } from 'react-router-dom';

// Keeps filters in the address bar, so a filtered list can be linked and survives a refresh.
export function useFilters() {
  const [params, setParams] = useSearchParams();
  const filters = Object.fromEntries(params);
  const setFilter = (name, value) => setParams((old) => {
    const next = new URLSearchParams(old);
    if (value) next.set(name, value); else next.delete(name);
    if (name !== 'page') next.delete('page');
    return next;
  }, { replace: true });
  return [filters, setFilter];
}
