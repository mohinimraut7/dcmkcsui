import { LockKeyhole } from 'lucide-react';
import Backdrop from '../../components/ui/Backdrop';
import { ASSETS } from '../../config/office';
import { useT } from '../../i18n/useT';
import GoldDivider from './GoldDivider';
import LoginForm from './LoginForm';

export default function LoginCard() {
  const { t } = useT();
  return (
    <section className="relative isolate w-full max-w-md rounded-3xl px-7 py-9 shadow-2xl sm:px-10">
      <Backdrop images={ASSETS.loginCard} className="object-fill" />
      <div className="text-center">
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-linear-to-br from-[#f0c563] to-[#c8922a] text-white shadow-md"><LockKeyhole size={30} aria-hidden /></span>
        <h1 className="mt-4 font-serif text-3xl font-bold text-navy">{t('login.title')}</h1>
        <p className="mx-auto mt-2 max-w-64 text-sm font-medium">{t('app.fullName')}</p>
        <GoldDivider className="my-4" />
      </div>
      <LoginForm />
    </section>
  );
}
