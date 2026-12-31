import { useT } from '../../i18n/useT';
import Card from './Card';

const Note = ({ children }) => <Card className="px-6 py-10 text-center text-sm text-muted">{children}</Card>;

// Wraps anything loaded from the server: waiting, failed, empty, or the content.
export default function Result({ query, empty, isEmpty = (d) => (d.items ?? d).length === 0, children }) {
  const { t } = useT();
  if (query.isLoading) return <Note>{t('common.loading')}</Note>;
  if (!query.data) return <Note>{t(`error.${query.error?.data?.code ?? 'NETWORK'}`)}</Note>;
  if (empty && isEmpty(query.data)) return <Note>{empty}</Note>;
  return children(query.data);
}
