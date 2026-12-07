import { lazy, Suspense, useEffect } from 'react';
import { About } from './components/About';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Expertise } from './components/Expertise';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Journey } from './components/Journey';
import { Labs } from './components/Labs';
import { Nav } from './components/Nav';
import { Research } from './components/Research';
import { Skills } from './components/Skills';
import { Trace } from './components/Trace';
import { Work } from './components/Work';
import { useRichEffects } from './hooks/useMedia';
import { useLang } from './i18n';

const GlowCursor = lazy(() => import('./effects/GlowCursor'));

export const App = () => {
  const { t } = useLang();
  const rich = useRichEffects();

  // The page is drawn by script, so a link to a section (#about, #research…) has nothing to jump to
  // when the browser first reads it. Jump once the sections exist.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: 'start', behavior: 'instant' }));
  }, []);

  return (
    <>
      <a className="skip" href="#main">
        {t.nav.skip}
      </a>
      <Nav />
      <Trace />
      <main id="main" tabIndex={-1}>
        <Hero />
        <About />
        <Expertise />
        <Work />
        <Labs />
        <Skills />
        <Journey />
        <Certifications />
        <Research />
        <Contact />
      </main>
      <Footer />
      {rich && (
        <Suspense fallback={null}>
          <GlowCursor
            className="glow-layer"
            aria-hidden="true"
            color="#35D5F2"
            secondaryColor="#A5EAF7"
            intensity={0.55}
            trailWidth={2.2}
            linger={0.8}
            glow={0.7}
            hotspot={0.4}
            followSpeed={0.55}
            clickBurst={false}
            quality="low"
            maxDevicePixelRatio={1.5}
          />
        </Suspense>
      )}
    </>
  );
};
