import { useId } from 'react';

export default function Field({ label, hint, as: Tag = 'input', className = '', children, ...rest }) {
  const id = useId();
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold">{label}{rest.required && <span className="text-red-700"> *</span>}</label>
      <Tag id={id} className="field" {...rest}>{children}</Tag>
      {hint && <p className="mt-1 text-[13px] text-muted">{hint}</p>}
    </div>
  );
}
