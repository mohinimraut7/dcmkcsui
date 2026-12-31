import { CircleCheck, Pencil, Send } from 'lucide-react';
import { useState } from 'react';
import { api } from '../../app/api';
import Button from '../../components/ui/Button';
import { useAction } from '../../hooks/useAction';
import { useT } from '../../i18n/useT';
import MeetingForm from '../meetings/MeetingForm';
import PublishForm from './PublishForm';
import WhatsAppShare from './WhatsAppShare';

// The one next step for the collector, plus editing until the meeting is completed.
export default function MeetingActions({ meeting }) {
  const { t } = useT();
  const [open, setOpen] = useState('');
  const [send, sending] = useAction(api.useSendAgendaMutation, 'meeting.sent');
  const [complete, completing] = useAction(api.useCompleteMeetingMutation, 'meeting.completed');
  const { _id: id, status } = meeting;
  const held = new Date(meeting.startsAt) <= new Date();
  return (
    <div className="mt-5 flex flex-wrap gap-2">
      {status === 'draft' && <Button icon={Send} disabled={sending} onClick={() => send({ id })}>{t('meeting.send')}</Button>}
      {status === 'agenda_sent' && <Button icon={CircleCheck} onClick={() => setOpen('publish')}>{t('meeting.publish')}</Button>}
      {status === 'published' && <WhatsAppShare meeting={meeting} />}
      {held && ['agenda_sent', 'published'].includes(status) && <Button icon={CircleCheck} disabled={completing} onClick={() => complete({ id })}>{t('meeting.complete')}</Button>}
      {status !== 'completed' && <Button look="light" icon={Pencil} onClick={() => setOpen('edit')}>{t('meeting.edit')}</Button>}
      {open === 'edit' && <MeetingForm meeting={meeting} onClose={() => setOpen('')} />}
      {open === 'publish' && <PublishForm meeting={meeting} onClose={() => setOpen('')} />}
    </div>
  );
}
