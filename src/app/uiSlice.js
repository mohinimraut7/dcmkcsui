import { createSlice } from '@reduxjs/toolkit';

const saved = localStorage.getItem('dcmkcs_lang');

const uiSlice = createSlice({
  name: 'ui',
  initialState: { lang: saved === 'mr' ? 'mr' : 'en', sidebarOpen: false, toast: null },
  reducers: {
    setLang(state, { payload }) { state.lang = payload; localStorage.setItem('dcmkcs_lang', payload); },
    setSidebar(state, { payload }) { state.sidebarOpen = payload; },
    showToast(state, { payload }) { state.toast = payload; },
    hideToast(state) { state.toast = null; },
  },
});

export const { setLang, setSidebar, showToast, hideToast } = uiSlice.actions;
export default uiSlice.reducer;
