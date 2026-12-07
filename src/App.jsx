import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import SiteHeader from './components/SiteHeader.jsx';
import { SiteFooter } from './components/ContactCTA.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Work from './pages/Work.jsx';
import FAQ from './pages/FAQ.jsx';
import Contact from './pages/Contact.jsx';

function RouteEffects() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    const title = {
      '/': 'Ogunbanjo Oladayo Ayomide — Full-Stack Engineer & Designer',
      '/about': 'About — Ogunbanjo Oladayo Ayomide',
      '/work': 'Selected Work — Ogunbanjo Oladayo Ayomide',
      '/faq': 'FAQ — Ogunbanjo Oladayo Ayomide',
      '/contact': 'Contact — Ogunbanjo Oladayo Ayomide',
    }[pathname] || 'Ogunbanjo Oladayo Ayomide — Portfolio';
    document.title = title;
  }, [pathname]);
  return null;
}

function NotFound() {
  return (
    <main className="page-wrap section-pad min-h-[65vh]">
      <p className="eyebrow">That route is not here</p>
      <h1 className="display-title mt-5 max-w-3xl">Let’s get you <span className="serif-accent">back on track.</span></h1>
      <a href="/" className="button-primary mt-8">Return home</a>
    </main>
  );
}

export default function App() {
  return (
    <>
      <RouteEffects />
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-white focus:px-4 focus:py-3">Skip to content</a>
      <SiteHeader />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/work" element={<Work />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <SiteFooter />
    </>
  );
}
