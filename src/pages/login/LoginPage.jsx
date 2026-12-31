import LangSelect from '../../components/layout/LangSelect';
import Backdrop from '../../components/ui/Backdrop';
import { ASSETS } from '../../config/office';
import LoginCard from './LoginCard';
import LoginIntro from './LoginIntro';

export default function LoginPage() {
  return (
    <main className="relative isolate grid min-h-dvh lg:grid-cols-[54%_46%]">
      <Backdrop images={ASSETS.loginBackground} className="object-cover object-right" />
      <LangSelect className="absolute right-4 top-4 z-10" />
      <LoginIntro />
      <div className="grid place-items-center px-4 py-10"><LoginCard /></div>
    </main>
  );
}
