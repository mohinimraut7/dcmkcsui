import { api } from '../../app/api';
import Field from '../../components/forms/Field';
import PdfField from '../../components/forms/PdfField';
import SelectField from '../../components/forms/SelectField';
import { useT } from '../../i18n/useT';
import { toInputDate } from '../../lib/format';

export default function MeetingFields({ meeting, committeeId = '' }) {
  const { t, pick } = useT();
  const { data = [] } = api.useCommitteeOptionsQuery(undefined, { skip: Boolean(meeting) });
  return (
    <>
      {!meeting && <SelectField key={data.length} name="committee" label={t('committee.one')} defaultValue={committeeId} placeholder={t('common.choose')} options={data.map((c) => [c._id, pick(c.name)])} required />}
      <Field name="title" label={t('meeting.name')} defaultValue={pick(meeting?.title)} maxLength={300} required />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field name="number" label={t('meeting.number')} defaultValue={meeting?.number} maxLength={60} placeholder="2027/01" required />
        <Field name="startsAt" type="datetime-local" label={t('meeting.dateTime')} defaultValue={toInputDate(meeting?.startsAt)} required />
      </div>
      <Field name="venue" label={t('meeting.venue')} defaultValue={pick(meeting?.venue)} maxLength={200} />
      <PdfField name="agenda" label={t('meeting.agendaPdf')} hint={meeting && t('meeting.replaceHint')} required={!meeting} />
    </>
  );
}
