import { CalendarCheck2, CircleCheck, FileText, Flag, Send, Upload } from 'lucide-react';
import { useT } from '../../i18n/useT';

const STEPS = [['held', CalendarCheck2], ['decisions', FileText], ['assigned', Send], ['submitted', Upload], ['verified', CircleCheck], ['closed', Flag]];

const Step = ({ name, icon: Icon, count, main }) => {
  const { t } = useT();
  return (
    <li className="relative flex flex-col items-center text-center sm:not-first:before:absolute sm:not-first:before:right-1/2 sm:not-first:before:top-6 sm:not-first:before:h-0.5 sm:not-first:before:w-full sm:not-first:before:bg-gold/70">
      <span className={`relative z-10 grid size-12 place-items-center rounded-full border shadow-sm ${main ? 'border-gold bg-gold-soft text-amber-ink' : 'border-line bg-white text-navy'}`}><Icon size={21} aria-hidden /></span>
      <span className="mt-2 flex min-h-9 items-start text-[13px] font-semibold leading-snug">{t(`flow.${name}`)}</span>
      <span className={`font-serif text-[1.7rem] font-bold leading-tight ${main ? 'text-amber-ink' : 'text-navy'}`}>{count}</span>
    </li>
  );
};

export default function FlowSteps({ steps }) {
  return (
    <ol className="mt-6 grid grid-cols-3 gap-y-5 sm:grid-cols-6">
      {STEPS.map(([name, icon]) => <Step key={name} name={name} icon={icon} count={steps[name]} main={name === 'assigned'} />)}
    </ol>
  );
}
