import { useEffect } from 'react';
import { useT } from '../i18n/useT';

// The browser's own "fill in this field" bubbles follow the browser language. This gives them the language on screen.
export function useFormMessages() {
  const { t } = useT();
  useEffect(() => {
    const explain = ({ target }) => {
      if (!target.validity.customError) target.setCustomValidity(t(target.validity.valueMissing ? 'common.required' : 'common.wrongFormat'));
    };
    const clear = ({ target }) => target.setCustomValidity?.('');
    document.addEventListener('invalid', explain, true);
    document.addEventListener('input', clear, true);
    return () => { document.removeEventListener('invalid', explain, true); document.removeEventListener('input', clear, true); };
  }, [t]);
}
