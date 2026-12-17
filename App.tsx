import { useEffect, useState } from 'react';
import { Header } from '@/sections/Header';
import { Hero } from '@/sections/Hero';
import { Services } from '@/sections/Services';
import { Pricing } from '@/sections/Pricing';
import { Advantages } from '@/sections/Advantages';
import { Booking } from '@/sections/Booking';
import { Contacts } from '@/sections/Contacts';
import { Footer } from '@/sections/Footer';
import { Admin } from '@/pages/Admin';

function usePath() {
  const [path, setPath] = useState(window.location.pathname);
  useEffect(() => {
    const onPop = () => setPath(window.location.pathname);
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);
  return path;
}

function App() {
  const path = usePath();

  if (path === '/admin') {
    return <Admin />;
  }

  return (
    <div className="min-h-screen bg-graphite-900 text-zinc-100">
      <a
        href="#services"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-brand-500 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Перейти к содержанию
      </a>
      <Header />
      <main>
        <Hero />
        <Services />
        <Pricing />
        <Advantages />
        <Booking />
        <Contacts />
      </main>
      <Footer />
    </div>
  );
}

export default App;
