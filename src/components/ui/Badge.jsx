const TONE = {
  purple: 'bg-violet-100 text-violet-800',
  red: 'bg-red-100 text-red-800',
  blue: 'bg-blue-100 text-blue-800',
  green: 'bg-emerald-100 text-emerald-800',
  gold: 'bg-gold-soft text-[#6b4300]',
  plain: 'border border-line bg-white text-muted',
};
const STATUS_TONE = {
  awaiting_approval: 'purple', delayed: 'red', in_progress: 'blue', completed: 'green',
  draft: 'plain', agenda_sent: 'blue', published: 'gold', approved: 'green', rejected: 'red',
};

export default function Badge({ tone, status, children }) {
  const color = TONE[tone ?? STATUS_TONE[status] ?? 'plain'];
  return <span className={`inline-block rounded-md px-2.5 py-1 text-xs font-semibold leading-snug ${color}`}>{children}</span>;
}
