export default function Tabs({ tabs, active, onChange, label }) {
  return (
    <div role="group" aria-label={label} className="mb-5 flex gap-1 overflow-x-auto border-b border-line">
      {tabs.map(([key, text]) => (
        <button key={key} type="button" aria-pressed={key === active} onClick={() => onChange(key)}
          className={`-mb-px shrink-0 border-b-[3px] px-4 py-2.5 text-sm font-semibold ${key === active ? 'border-gold text-navy' : 'border-transparent text-muted hover:text-navy'}`}>
          {text}
        </button>
      ))}
    </div>
  );
}
