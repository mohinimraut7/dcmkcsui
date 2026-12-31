import BilingualField from '../../components/forms/BilingualField';
import Field from '../../components/forms/Field';
import FormActions from '../../components/forms/FormActions';
import SelectField from '../../components/forms/SelectField';
import { DEPARTMENTS } from '../../config/options';
import { useT } from '../../i18n/useT';
import { inLanguage, readForm } from '../../lib/forms';
import MemberRole from './MemberRole';

export default function NewMember({ onSave, saving, onCancel }) {
  const text = useT();
  const { t, dept } = text;
  const submit = (event) => {
    const { type, department, phone, isSecretary, name, position } = readForm(event);
    onSave({ type, department, phone, isSecretary: Boolean(isSecretary), name: inLanguage(name, text), position: inLanguage(position, text) });
  };
  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <BilingualField name="name" label={t('common.name')} maxLength={300} required />
        <BilingualField name="position" label={t('common.position')} maxLength={300} required />
        <SelectField name="department" label={t('common.department')} placeholder={t('common.choose')} options={DEPARTMENTS.map((d) => [d, dept(d)])} />
        <Field name="phone" type="tel" label={t('common.phone')} pattern="\+?[0-9]{10,13}" hint={t('member.phoneHint')} />
      </div>
      <MemberRole />
      <FormActions saving={saving} onCancel={onCancel} label={t('member.add')} />
    </form>
  );
}
