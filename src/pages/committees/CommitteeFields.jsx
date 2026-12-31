import BilingualField from '../../components/forms/BilingualField';
import SelectField from '../../components/forms/SelectField';
import { CADENCES, CATEGORIES, DEPARTMENTS } from '../../config/options';
import { useT } from '../../i18n/useT';

export default function CommitteeFields({ committee }) {
  const { t, dept } = useT();
  return (
    <>
      <BilingualField name="name" label={t('committee.name')} value={committee?.name} required />
      <BilingualField name="purpose" label={t('committee.purpose')} value={committee?.purpose} as="textarea" rows="2" />
      <div className="grid gap-4 sm:grid-cols-2">
        <SelectField name="category" label={t('committee.category')} defaultValue={committee?.category} options={CATEGORIES.map((c) => [c, t(`category.${c}`)])} required />
        <SelectField name="cadence" label={t('committee.cadence')} defaultValue={committee?.cadence ?? 'need_based'} options={CADENCES.map((c) => [c, t(`cadence.${c}`)])} required />
        <SelectField name="department" label={t('common.department')} defaultValue={committee?.department} placeholder={t('common.choose')} options={DEPARTMENTS.map((d) => [d, dept(d)])} />
      </div>
    </>
  );
}
