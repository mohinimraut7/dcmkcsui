import { useState } from 'react';
import { api } from '../../app/api';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import { useAction } from '../../hooks/useAction';
import { useT } from '../../i18n/useT';
import AttendanceRow from './AttendanceRow';
import NotOpenYet from './NotOpenYet';

export default function AttendanceSection({ meeting, canRecord }) {
  const { t } = useT();
  const [save, saving] = useAction(api.useSaveAttendanceMutation, 'attendance.saved');
  const saved = Object.fromEntries(meeting.attendance.map((a) => [a.user, a.present]));
  const [marks, setMarks] = useState(saved);
  const members = meeting.committee.members.filter((m) => m.user);
  if (!canRecord && !meeting.attendance.length) return <NotOpenYet meeting={meeting} />;
  const present = members.filter((m) => marks[m.user._id]).length;
  const submit = () => save({ id: meeting._id, body: { attendance: members.map((m) => ({ user: m.user._id, present: Boolean(marks[m.user._id]) })) } });
  return (
    <Card className="p-5">
      <p className="mb-2 font-bold">{t('attendance.count', { present, total: members.length })}</p>
      <ul className="divide-y divide-line">
        {members.map((m) => <AttendanceRow key={m.user._id} member={m} present={marks[m.user._id]} onMark={canRecord && ((value) => setMarks({ ...marks, [m.user._id]: value }))} />)}
      </ul>
      {canRecord && <div className="mt-4 flex justify-end"><Button disabled={saving} onClick={submit}>{t('attendance.save')}</Button></div>}
    </Card>
  );
}
