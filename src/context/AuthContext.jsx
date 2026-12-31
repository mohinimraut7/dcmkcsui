import { createContext, use, useMemo } from 'react';
import { useDispatch } from 'react-redux';
import { api } from '../app/api';
import { resetPopup } from '../lib/popup';

const AuthContext = createContext(null);
export const useAuth = () => use(AuthContext);

export function AuthProvider({ children }) {
  const dispatch = useDispatch();
  const { data, isLoading, isError } = api.useMeQuery();
  const [callLogout] = api.useLogoutMutation();
  const value = useMemo(() => {
    const user = isError ? null : data?.user ?? null;
    const signIn = (session) => { resetPopup(); dispatch(api.util.upsertQueryData('me', undefined, session)); };
    const signOut = async () => { await callLogout(); dispatch(api.util.resetApiState()); };
    return { user, features: data?.features ?? {}, isLoading, isCollector: user?.role === 'collector', signIn, signOut };
  }, [data, isLoading, isError, callLogout, dispatch]);
  return <AuthContext value={value}>{children}</AuthContext>;
}
