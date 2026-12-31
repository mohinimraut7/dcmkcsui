export default function IconField({ icon: Icon, as: Tag = 'input', children, end, ...rest }) {
  return (
    <div className="relative">
      <Icon size={18} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-navy" aria-hidden />
      <Tag className={`field pl-11! ${end ? 'pr-12!' : ''}`} {...rest}>{children}</Tag>
      {end}
    </div>
  );
}
