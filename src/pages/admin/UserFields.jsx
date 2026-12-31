import BilingualField from '../../components/forms/BilingualField';
import Field from '../../components/forms/Field';
import SelectField from '../../components/forms/SelectField';
import { DEPARTMENTS, ROLES } from '../../config/options';
import { useAuth } from '../../context/AuthContext';
import { useT } from '../../i18n/useT';

export default function UserFields() {
  const { t, dept } = useT();
  const { user } = useAuth();
  const roles = user.role === 'superadmin' ? ROLES : ['member'];
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        <BilingualField name="name" label={t('common.name')} maxLength={300} required />
        <BilingualField name="position" label={t('common.position')} maxLength={300} required />
        <SelectField name="role" label={t('admin.role')} options={roles.map((r) => [r, t(`role.${r}`)])} />
        <Field name="userId" label={t('login.userId')} hint={t('admin.userIdHint')} pattern="[a-z0-9._\-]{3,40}" autoCapitalize="none" />
        <SelectField name="department" label={t('common.department')} placeholder={t('common.choose')} options={DEPARTMENTS.map((d) => [d, dept(d)])} />
        <Field name="phone" type="tel" label={t('common.phone')} pattern="\+?[0-9]{10,13}" hint={t('member.phoneHint')} />
      </div>
    </>
  );
}
