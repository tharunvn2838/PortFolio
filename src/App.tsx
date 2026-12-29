import { MotionConfig } from 'framer-motion';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { LuxuryChrome } from './components/LuxuryChrome';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { ResumeSection } from './components/ResumeSection';
import { Skills } from './components/Skills';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#0B0D12] text-[#F3F0E8]">
        <LuxuryChrome />
        <Navbar />
        <main className="relative">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Education />
          <ResumeSection />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
