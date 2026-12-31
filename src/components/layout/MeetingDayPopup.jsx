import { useState } from 'react';
import { api } from '../../app/api';
import { useAuth } from '../../context/AuthContext';
import { useT } from '../../i18n/useT';
import { markPopupSeen, popupSeen } from '../../lib/popup';
import Button from '../ui/Button';
import Modal from '../ui/Modal';
import TodayMeeting from './TodayMeeting';

// Opens once after login on the day of a meeting.
export default function MeetingDayPopup() {
  const { t } = useT();
  const { user } = useAuth();
  const [closed, setClosed] = useState(popupSeen);
  const { data = [] } = api.useTodaysMeetingsQuery(undefined, { skip: closed || user.role === 'superadmin' });
  if (closed || !data.length) return null;
  const close = () => { markPopupSeen(); setClosed(true); };
  return (
    <Modal title={t('popup.title')} onClose={close}>
      <div className="space-y-4">{data.map((m) => <TodayMeeting key={m._id} meeting={m} onOpen={close} />)}</div>
      <div className="mt-5 flex justify-end"><Button look="light" onClick={close}>{t('common.close')}</Button></div>
    </Modal>
  );
}
