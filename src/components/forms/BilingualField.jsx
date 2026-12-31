import { useT } from '../../i18n/useT';
import Field from './Field';

// One box for a value that is saved per language. It shows and takes the language chosen on screen.
export default function BilingualField({ value, ...rest }) {
  const { pick, lang } = useT();
  return <Field defaultValue={pick(value)} lang={lang} {...rest} />;
}
