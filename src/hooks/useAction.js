import { useDispatch } from 'react-redux';
import { showToast } from '../app/uiSlice';
import { useT } from '../i18n/useT';

// Runs a save call and shows what happened. Resolves to the reply, or null when it failed.
export function useAction(mutation, successKey) {
  const [run, { isLoading }] = mutation();
  const dispatch = useDispatch();
  const { t } = useT();
  const act = async (args) => {
    const { data, error } = await run(args);
    if (error) dispatch(showToast({ kind: 'error', text: t(`error.${error.data?.code ?? 'NETWORK'}`) }));
    else if (successKey) dispatch(showToast({ kind: 'success', text: t(successKey) }));
    return error ? null : data ?? {};
  };
  return [act, isLoading];
}
