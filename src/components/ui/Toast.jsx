import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { hideToast } from '../../app/uiSlice';

export default function Toast() {
  const toast = useSelector((state) => state.ui.toast);
  const dispatch = useDispatch();
  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => dispatch(hideToast()), 5000);
    return () => clearTimeout(timer);
  }, [toast, dispatch]);
  const color = toast?.kind === 'error' ? 'bg-red-800' : 'bg-emerald-800';
  // A popover stays above open dialogs.
  return (
    <div role="status" aria-live="polite" popover="manual" ref={(node) => node?.isConnected && node.togglePopover(Boolean(toast))}
      className={`fixed inset-auto bottom-6 left-1/2 w-max max-w-[calc(100vw-2rem)] -translate-x-1/2 rounded-lg px-5 py-3 text-sm font-medium text-white shadow-xl ${color}`}>
      {toast?.text}
    </div>
  );
}
