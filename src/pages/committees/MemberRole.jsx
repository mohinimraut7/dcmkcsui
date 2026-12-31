import SelectField from '../../components/forms/SelectField';
import { MEMBER_TYPES } from '../../config/options';
import { useT } from '../../i18n/useT';

export default function MemberRole() {
  const { t } = useT();
  return (
    <div className="grid items-end gap-4 sm:grid-cols-2">
      <SelectField name="type" label={t('member.type')} options={MEMBER_TYPES.map((m) => [m, t(`memberType.${m}`)])} />
      <label className="flex items-center gap-2 py-2.5 text-sm font-medium"><input type="checkbox" name="isSecretary" className="size-4 accent-navy" />{t('member.makeSecretary')}</label>
    </div>
  );
}
