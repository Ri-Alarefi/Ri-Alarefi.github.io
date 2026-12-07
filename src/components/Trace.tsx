import { useEffect, useRef, useState } from 'react';
import type { SectionId } from '../content/types';
import { useLang } from '../i18n';

type Mark = { id: SectionId; at: number };

// A thin line on the start edge of the page that fills as you scroll, with one node per section.
// It shows where you are in the page; clicking a node jumps to that section.
export const Trace = () => {
  const { t, lang } = useLang();
  const [marks, setMarks] = useState<Mark[]>([]);
  const [active, setActive] = useState<SectionId | null>(null);
  const fillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-trace]'));
      setMarks(sections.map(s => ({ id: s.id as SectionId, at: Math.min(1, Math.max(0, (s.offsetTop - window.innerHeight * 0.35) / Math.max(1, max))) })));
    };
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const progress = max > 0 ? window.scrollY / max : 0;
        fillRef.current?.style.setProperty('--p', String(progress));
        const line = window.innerHeight * 0.4;
        let current: SectionId | null = null;
        document.querySelectorAll<HTMLElement>('[data-trace]').forEach(s => {
          if (s.getBoundingClientRect().top <= line) current = s.id as SectionId;
        });
        setActive(current);
      });
    };
    measure();
    onScroll();
    const ro = new ResizeObserver(() => {
      measure();
      onScroll();
    });
    ro.observe(document.body);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <nav className="trace" aria-label={lang === 'ar' ? 'التقدم في الصفحة' : 'Page progress'}>
      <div className="trace-track" ref={fillRef}>
        <div className="trace-fill" />
        {marks.map(m => (
          <a
            key={m.id}
            href={`#${m.id}`}
            className={`trace-node${active === m.id ? ' is-active' : ''}`}
            style={{ top: `${m.at * 100}%` }}
            aria-label={t.nav.sections[m.id]}
            aria-current={active === m.id ? 'location' : undefined}
          >
            <span className="trace-label">{t.nav.sections[m.id]}</span>
          </a>
        ))}
      </div>
    </nav>
  );
};
