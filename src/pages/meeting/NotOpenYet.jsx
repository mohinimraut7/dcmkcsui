import Card from '../../components/ui/Card';
import { useT } from '../../i18n/useT';

export default function NotOpenYet({ meeting }) {
  const { t } = useT();
  return <Card className="p-6 text-sm text-muted">{t(meeting.status === 'draft' ? 'error.SEND_AGENDA_FIRST' : 'error.MEETING_NOT_STARTED')}</Card>;
}
