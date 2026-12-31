import Button from '../../components/ui/Button';
import { useAuth } from '../../context/AuthContext';
import { useT } from '../../i18n/useT';

export default function CycleAction({ committee, onPlan }) {
  const { t } = useT();
  const { isCollector } = useAuth();
  const { nextMeeting: next, lastMeeting: last } = committee;
  const style = 'mt-auto w-full';
  if (isCollector && !next) return <Button look="light" className={style} onClick={() => onPlan(committee._id)}>{t('meeting.add')}</Button>;
  if (next) return <Button look="light" className={style} to={`/meetings/${next.id}`}>{t(isCollector ? 'meeting.circulate' : 'meeting.viewAgenda')}</Button>;
  if (last) return <Button look="light" className={style} to={`/meetings/${last.id}`}>{t('meeting.openLast')}</Button>;
  return null;
}
