import { useT } from '../../i18n/useT';
import Button from './Button';

export default function Pager({ data, onPage }) {
  const { t } = useT();
  const pages = Math.ceil((data?.total ?? 0) / (data?.limit ?? 1));
  if (pages < 2) return null;
  const { page } = data;
  return (
    <nav aria-label={t('common.pages')} className="mt-5 flex items-center justify-center gap-4 text-sm">
      <Button look="light" size="sm" disabled={page === 1} onClick={() => onPage(page - 1)}>{t('common.previous')}</Button>
      <span className="text-muted">{t('common.pageOf', { page, pages })}</span>
      <Button look="light" size="sm" disabled={page === pages} onClick={() => onPage(page + 1)}>{t('common.next')}</Button>
    </nav>
  );
}
