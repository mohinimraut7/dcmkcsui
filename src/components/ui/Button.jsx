import { Link } from 'react-router-dom';

const LOOK = {
  primary: 'bg-navy text-white hover:bg-[#0f3b6b]',
  gold: 'bg-gold-soft text-navy hover:bg-[#f2d48d]',
  light: 'border border-line bg-[#f4f7fc] text-navy hover:border-[#c5d0e2] hover:bg-white',
  danger: 'border border-red-200 bg-white text-red-700 hover:bg-red-50',
  whatsapp: 'bg-[#12703f] text-white hover:bg-[#0d5a32]',
};
const SIZE = { md: 'px-4 py-2.5 text-sm', sm: 'px-3 py-1.5 text-[13px]' };

export default function Button({ look = 'primary', size = 'md', icon: Icon, to, href, className = '', children, ...rest }) {
  const style = `inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors ${LOOK[look]} ${SIZE[size]} ${className}`;
  const content = <>{Icon && <Icon size={16} aria-hidden />}{children}</>;
  if (to) return <Link to={to} className={style} {...rest}>{content}</Link>;
  if (href) return <a href={href} target="_blank" rel="noreferrer" className={style} {...rest}>{content}</a>;
  return <button type="button" className={style} {...rest}>{content}</button>;
}
