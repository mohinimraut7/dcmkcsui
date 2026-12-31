const KEY = 'dcmkcs_popup_seen';

export const popupSeen = () => sessionStorage.getItem(KEY) === new Date().toDateString();
export const markPopupSeen = () => sessionStorage.setItem(KEY, new Date().toDateString());
export const resetPopup = () => sessionStorage.removeItem(KEY);
