import { useT } from '../../i18n/useT';
import Button from '../ui/Button';

export default function FormActions({ saving, disabled, onCancel, label }) {
  const { t } = useT();
  return (
    <div className="flex justify-end gap-2 pt-2">
      {onCancel && <Button look="light" onClick={onCancel}>{t('common.cancel')}</Button>}
      <Button type="submit" disabled={saving || disabled}>{saving ? t('common.saving') : label}</Button>
    </div>
  );
}
