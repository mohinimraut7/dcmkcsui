import Badge from '../../components/ui/Badge';
import { useT } from '../../i18n/useT';

const Choice = ({ on, tone, onClick, children }) => (
  <button type="button" aria-pressed={on} onClick={onClick} className={`px-4 py-2 text-[13px] font-semibold ${on ? tone : 'bg-white text-muted hover:bg-cream'}`}>{children}</button>
);

export default function AttendanceRow({ member, present, onMark }) {
  const { t, pick } = useT();
  return (
    <li className="flex flex-wrap items-center justify-between gap-3 py-3">
      <div><p className="font-semibold">{pick(member.user.name)}</p><p className="text-[13px] text-muted">{pick(member.position)}</p></div>
      {onMark ? (
        <div className="flex overflow-hidden rounded-lg border border-line">
          <Choice on={present === true} tone="bg-emerald-700 text-white" onClick={() => onMark(true)}>{t('attendance.present')}</Choice>
          <Choice on={present === false} tone="bg-red-700 text-white" onClick={() => onMark(false)}>{t('attendance.absent')}</Choice>
        </div>
      ) : <Badge tone={present ? 'green' : 'red'}>{t(present ? 'attendance.present' : 'attendance.absent')}</Badge>}
    </li>
  );
}
