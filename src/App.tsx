import './index.css';
import { ErrorBoundary } from './components/effects/ErrorBoundary';
import { Nav } from './components/layout/Nav';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Skills } from './components/sections/Skills';
import { Projects } from './components/sections/Projects';
import { Experience } from './components/sections/Experience';
import { Contact } from './components/sections/Contact';
import { Footer } from './components/layout/Footer';
import { BackToTop } from './components/ui/BackToTop';
import { MouseGlow } from './components/effects/MouseGlow';

function App() {
  return (
    <ErrorBoundary>
      <div id="top" className="min-h-screen bg-bg-primary font-body text-text-primary">
        <MouseGlow />
        <Nav />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Contact />
        </main>
        <Footer />
        <BackToTop />
      </div>
    </ErrorBoundary>
  );
}

export default App;
