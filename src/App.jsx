

import { useEffect, useState } from 'react';
import { Header, Hero } from './components/NavigationHero';
import Services from './components/Services';
import { About, Makes, Why, Contact, Footer } from './components/Sections';

export default function App() {
  const [enquiry, setEnquiry] = useState('');
  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const targets = document.querySelectorAll('[data-reveal]');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -32px 0px' });

    targets.forEach(target => {
      target.classList.add('reveal-pending');
      observer.observe(target);
    });

    return () => observer.disconnect();
  }, []);

  return <div id="top" className="page-transition">
    <Header />
    <main>
      <Hero /><Makes /><About />
      <Services onEnquire={setEnquiry} />
      <Why /><Contact enquiry={enquiry} />
    </main>
    <Footer />
  </div>;
}

