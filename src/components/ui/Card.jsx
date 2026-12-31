export default function Card({ as: Tag = 'section', className = '', children, ...rest }) {
  return <Tag className={`rounded-xl border border-line bg-white shadow-card ${className}`} {...rest}>{children}</Tag>;
}
