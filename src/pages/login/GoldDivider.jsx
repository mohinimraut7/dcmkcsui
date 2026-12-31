export default function GoldDivider({ className = 'my-7' }) {
  return (
    <div className={`mx-auto flex w-56 max-w-full items-center gap-3 ${className}`} aria-hidden>
      <span className="h-px flex-1 bg-gold/60" /><span className="size-2 rotate-45 bg-gold" /><span className="h-px flex-1 bg-gold/60" />
    </div>
  );
}
