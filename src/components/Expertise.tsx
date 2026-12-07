import type { PointerEvent } from 'react';
import { useLang } from '../i18n';
import { Icon, type IconName } from './Icon';
import { Section } from './Section';

const icons: Record<'net' | 'it' | 'biz', IconName> = { net: 'shield', it: 'server', biz: 'layers' };

// Moves a soft light under the pointer; purely a response to the visitor's own movement.
export const spotlight = (e: PointerEvent<HTMLElement>) => {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty('--mx', `${e.clientX - r.left}px`);
  el.style.setProperty('--my', `${e.clientY - r.top}px`);
};

export const Expertise = () => {
  const { t } = useLang();
  return (
    <Section id="expertise" title={t.expertise.title} intro={t.expertise.intro} tone="raised">
      <div className="pillars">
        {t.expertise.items.map(item => (
          <article key={item.key} className="glass pillar spot" onPointerMove={spotlight}>
            <span className="pillar-icon">
              <Icon name={icons[item.key]} size={22} />
            </span>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
            <ul>
              {item.points.map(p => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
};
