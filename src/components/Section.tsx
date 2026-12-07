import type { ReactNode } from 'react';
import type { SectionId } from '../content/types';

// Shared frame for every content section: one id for the navigation and the trace, one heading, optional intro.
export const Section = ({
  id,
  title,
  intro,
  tone = 'base',
  children,
  className = ''
}: {
  id: SectionId;
  title: ReactNode;
  intro?: ReactNode;
  tone?: 'base' | 'raised';
  children: ReactNode;
  className?: string;
}) => (
  <section id={id} className={`section section-${tone} ${className}`.trim()} aria-labelledby={`${id}-title`} data-trace>
    <div className="wrap">
      <header className="section-head">
        <h2 id={`${id}-title`}>{title}</h2>
        {intro ? <p className="section-intro">{intro}</p> : null}
      </header>
      {children}
    </div>
  </section>
);
