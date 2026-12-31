import { formatDate, formatTime } from './format';

// Opens WhatsApp with the final agenda message ready to send. The link asks for login, so the PDF stays private.
export function whatsappLink(meeting, { t, pick, lang }) {
  const lines = [
    `*${pick(meeting.committee.name)}*`,
    `${pick(meeting.title)} (${t('meeting.number')}: ${meeting.number})`,
    `${t('meeting.date')}: *${formatDate(meeting.startsAt, lang)}, ${formatTime(meeting.startsAt, lang)}*`,
    meeting.venue && `${t('meeting.venue')}: ${pick(meeting.venue)}`,
    `${t('meeting.agendaLink')}: ${window.location.origin}/meetings/${meeting._id}`,
  ];
  return `https://wa.me/?text=${encodeURIComponent(lines.filter(Boolean).join('\n'))}`;
}
