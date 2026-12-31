import { Check } from 'lucide-react';
import { useT } from '../../i18n/useT';

const STEPS = ['draft', 'agenda_sent', 'published', 'completed'];

export default function MeetingSteps({ status }) {
  const { t } = useT();
  const current = STEPS.indexOf(status);
  return (
    <ol className="mt-6 grid grid-cols-2 gap-3 border-t border-line pt-5 lg:grid-cols-4">
      {STEPS.map((step, i) => (
        <li key={step} aria-current={i === current ? 'step' : undefined} className={`flex items-center gap-2.5 text-sm ${i <= current ? 'font-bold' : 'text-muted'}`}>
          <span className={`grid size-7 shrink-0 place-items-center rounded-full text-[13px] ${i <= current ? 'bg-navy text-white' : 'border border-line bg-white'}`}>{i <= current ? <Check size={15} aria-hidden /> : i + 1}</span>
          {t(`meetingStep.${step}`)}
        </li>
      ))}
    </ol>
  );
}
