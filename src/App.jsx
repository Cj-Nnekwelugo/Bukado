

import { useState } from 'react';
import { Header, Hero } from './components/NavigationHero';
import Services from './components/Services';
import { About, Makes, Why, Contact, Footer } from './components/Sections';

export default function App() {
  const [enquiry, setEnquiry] = useState('');
  return <div id="top">
    <Header />
    <main>
      <Hero /><Makes /><About />
      <Services onEnquire={setEnquiry} />
      <Why /><Contact enquiry={enquiry} />
    </main>
    <Footer />
  </div>;
}

