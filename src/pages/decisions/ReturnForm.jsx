import Field from '../../components/forms/Field';
import Button from '../../components/ui/Button';
import { useT } from '../../i18n/useT';
import { readForm } from '../../lib/forms';

export default function ReturnForm({ busy, onReturn }) {
  const { t } = useT();
  return (
    <form onSubmit={(event) => onReturn(readForm(event).note)} className="space-y-3 border-t border-line pt-4">
      <Field as="textarea" rows="2" name="note" label={t('review.reason')} maxLength={1000} required />
      <Button type="submit" look="light" disabled={busy}>{t('review.return')}</Button>
    </form>
  );
}
