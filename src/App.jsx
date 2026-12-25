
import { MotionConfig, motion } from 'motion/react';
import { useState } from 'react';
import { Header, Hero } from './components/NavigationHero';
import Services from './components/Services';
import { About, Makes, Why, Contact, Footer } from './components/Sections';

export default function App() {
  const [enquiry, setEnquiry] = useState('');

  return <MotionConfig reducedMotion="user">
    <motion.div id="top" initial={{ opacity: 0 }} animate={{ opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}>
      <Header />
      <main>
        <Hero /><Makes /><About />
        <Services onEnquire={setEnquiry} />
        <Why /><Contact enquiry={enquiry} />
      </main>
      <Footer />
    </motion.div>
  </MotionConfig>;
}

