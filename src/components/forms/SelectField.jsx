import Field from './Field';

export default function SelectField({ options, placeholder, ...rest }) {
  return (
    <Field as="select" {...rest}>
      {placeholder && <option value="">{placeholder}</option>}
      {options.map(([key, text]) => <option key={key} value={key}>{text}</option>)}
    </Field>
  );
}
