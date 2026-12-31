import { useEffect } from 'react';
import Toast from './components/ui/Toast';
import { useAuth } from './context/AuthContext';
import { useFormMessages } from './hooks/useFormMessages';
import { useT } from './i18n/useT';
import LoginPage from './pages/login/LoginPage';
import Pages from './Pages';

export default function App() {
  const { user, isLoading } = useAuth();
  const { lang } = useT();
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  useFormMessages();
  if (isLoading) return null;
  return (
    <>
      {user ? <Pages role={user.role} /> : <LoginPage />}
      <Toast />
    </>
  );
}
