import { useDispatch } from 'react-redux';
import { setLang } from '../../app/uiSlice';
import { useT } from '../../i18n/useT';

export default function LangSelect({ className = '' }) {
  const dispatch = useDispatch();
  const { t, lang } = useT();
  return (
    <select value={lang} onChange={(e) => dispatch(setLang(e.target.value))} aria-label={t('common.language')}
      className={`rounded-full border border-line bg-white py-2 pl-3 pr-1 text-[13px] font-bold text-navy ${className}`}>
      <option value="en">EN</option>
      <option value="mr">मराठी</option>
    </select>
  );
}
