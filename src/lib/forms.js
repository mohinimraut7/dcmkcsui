export const readForm = (event) => {
  event.preventDefault();
  return Object.fromEntries(new FormData(event.currentTarget));
};
const same = (typed, shown) => typed.replaceAll('\r\n', '\n').trim() === shown.trim();

// A form has one box per value. What was typed is saved in the language on screen, and the other language stays as saved.
export function inLanguage(typed = '', { lang, pick }, saved) {
  const { en = '', mr = '' } = saved ?? {};
  if (saved && same(typed, pick(saved))) return { en, mr };
  return typed.trim() ? { en, mr, [lang]: typed } : { en: '', mr: '' };
}
// A value shown in translation but not edited goes back exactly as it was saved.
export const unlessEdited = (typed, saved, pick) => (saved && typed !== undefined && same(typed, pick(saved)) ? saved : typed);

// Drops an empty file field, so the server treats it as "no new file".
export function toFormData(data) {
  const form = new FormData();
  Object.entries(data).forEach(([key, value]) => { if (!(value instanceof File && !value.size)) form.append(key, value); });
  return form;
}
