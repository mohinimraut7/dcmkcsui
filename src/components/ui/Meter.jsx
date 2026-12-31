export default function Meter({ value, label }) {
  return (
    <div role="img" aria-label={`${label}: ${value}%`} title={`${label}: ${value}%`} className="h-2.5 overflow-hidden rounded-full bg-[#e4eaf3]">
      <div className="h-full rounded-full bg-navy" style={{ width: `${value}%` }} />
    </div>
  );
}
