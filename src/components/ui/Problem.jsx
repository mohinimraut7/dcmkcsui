import { useT } from '../../i18n/useT';
import Button from './Button';
import Card from './Card';

export default function Problem() {
  const { t } = useT();
  return (
    <Card className="px-6 py-12 text-center">
      <p className="mb-4">{t('error.PAGE')}</p>
      <Button onClick={() => window.location.reload()}>{t('common.reload')}</Button>
    </Card>
  );
}
