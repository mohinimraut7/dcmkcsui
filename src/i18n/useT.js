import { useMemo } from 'react';
import { useSelector } from 'react-redux';
import { formatDateTime } from '../lib/format';
import en from './en';
import mr from './mr';
import { sampleInMarathi } from './sample';

const DICTIONARY = { en, mr };
const find = (lang, key) => key.split('.').reduce((node, part) => node?.[part], DICTIONARY[lang]);

export function makeTranslator(lang) {
  const plain = (value) => (lang === 'mr' && typeof value === 'string' ? sampleInMarathi(value) : value ?? '');
  const pick = (value) => (value && typeof value === 'object' ? value[lang] || value.en || value.mr || '' : plain(value));
  const show = (name, value) => (name === 'startsAt' ? formatDateTime(value, lang) : pick(value));
  const t = (key, params = {}) => {
    const text = find(lang, key) ?? find('en', key) ?? key.split('.').at(-1);
    return text.replace(/\{(\w+)\}/g, (_, name) => show(name, params[name]));
  };
  const dept = (name) => DICTIONARY[lang].dept?.[name] ?? name;
  return { t, pick, dept, lang };
}

// t() translates screen text, pick() shows a saved value in the chosen language.
export function useT() {
  const lang = useSelector((state) => state.ui.lang);
  return useMemo(() => makeTranslator(lang), [lang]);
}
