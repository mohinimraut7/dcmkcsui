export default function CardTitle({ icon: Icon, title, note, children }) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div className="flex items-start gap-3">
        {Icon && <Icon size={24} className="mt-0.5 shrink-0 text-gold" aria-hidden />}
        <div>
          <h2 className="font-bold leading-snug">{title}</h2>
          {note && <p className="text-[13px] text-muted">{note}</p>}
        </div>
      </div>
      {children}
    </div>
  );
}
