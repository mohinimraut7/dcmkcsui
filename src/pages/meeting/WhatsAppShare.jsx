import { MessageCircle } from 'lucide-react';
import Button from '../../components/ui/Button';
import { useT } from '../../i18n/useT';
import { whatsappLink } from '../../lib/whatsapp';

export default function WhatsAppShare({ meeting }) {
  const text = useT();
  return <Button look="whatsapp" icon={MessageCircle} href={whatsappLink(meeting, text)}>{text.t('meeting.whatsapp')}</Button>;
}
