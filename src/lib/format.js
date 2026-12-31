const ZONE = { timeZone: 'Asia/Kolkata' };
const locale = (lang) => (lang === 'mr' ? 'mr-IN-u-nu-latn' : 'en-IN');
const make = (options) => (value, lang) => (value ? new Intl.DateTimeFormat(locale(lang), { ...ZONE, ...options }).format(new Date(value)) : '');

export const formatDate = make({ day: 'numeric', month: 'short', year: 'numeric' });
const clock = make({ hour: 'numeric', minute: '2-digit', hour12: true });
const hourOf = make({ hour: 'numeric', hourCycle: 'h23' });
const PARTS = [[4, 'रात्री'], [12, 'सकाळी'], [16, 'दुपारी'], [19, 'सायंकाळी'], [24, 'रात्री']];
// Marathi says the part of the day in words instead of AM and PM.
export function formatTime(value, lang) {
  if (!value || lang !== 'mr') return clock(value, lang);
  const hour = Number.parseInt(hourOf(value, 'en'), 10);
  return `${PARTS.find(([until]) => hour < until)[1]} ${clock(value, 'en').replace(/\s?[ap]m/i, '')}`;
}
export const formatDay = make({ day: '2-digit' });
export const formatMonth = make({ month: 'short' });
export const formatDateTime = (value, lang) => `${formatDate(value, lang)}, ${formatTime(value, lang)}`;

export function formatSize(bytes = 0) {
  return bytes >= 1048576 ? `${(bytes / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

export function timeAgo(value, lang) {
  const minutes = Math.round((Date.now() - new Date(value)) / 60000);
  const words = new Intl.RelativeTimeFormat(locale(lang), { numeric: 'auto' });
  if (minutes < 60) return words.format(-minutes, 'minute');
  if (minutes < 1440) return words.format(-Math.round(minutes / 60), 'hour');
  return words.format(-Math.round(minutes / 1440), 'day');
}

// <input type="datetime-local"> has no time zone, so both ways are fixed to IST.
export const toInputDate = (value) => (value ? new Date(new Date(value).getTime() + 19800000).toISOString().slice(0, 16) : '');
export const fromInputDate = (value) => (value ? new Date(`${value}:00+05:30`).toISOString() : '');
export const fileUrl = (file, download) => `/api/files/${file.key}?name=${encodeURIComponent(file.name)}${download ? '&download=1' : ''}`;
