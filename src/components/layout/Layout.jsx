import { Suspense, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { DocViewerProvider } from '../../context/DocViewerContext';
import ErrorBoundary from '../ui/ErrorBoundary';
import Footer from './Footer';
import MeetingDayPopup from './MeetingDayPopup';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

export default function Layout() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return (
    <DocViewerProvider>
      <div className="min-h-dvh lg:pl-64">
        <Sidebar />
        <div className="flex min-h-dvh flex-col">
          <Navbar />
          <main className="mx-auto w-full max-w-[1500px] flex-1 px-4 py-6 sm:px-6"><ErrorBoundary key={pathname}><Suspense fallback={null}><Outlet /></Suspense></ErrorBoundary></main>
          <Footer />
        </div>
        <MeetingDayPopup />
      </div>
    </DocViewerProvider>
  );
}
