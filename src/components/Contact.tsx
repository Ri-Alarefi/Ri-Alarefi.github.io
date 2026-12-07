import { lazy, Suspense, useState, type ReactNode } from 'react';
import { profile } from '../content/profile';
import { useRichEffects } from '../hooks/useMedia';
import { useLang } from '../i18n';
import { Icon } from './Icon';

const SwarmCursor = lazy(() => import('../effects/SwarmCursor'));

// The swarm only runs with a fine pointer, a wide screen and motion allowed; otherwise the panel renders as is.
const Swarm = ({ children }: { children: ReactNode }) => {
  const rich = useRichEffects();
  if (!rich) return <>{children}</>;
  return (
    <Suspense fallback={children}>
      <SwarmCursor
        className="contact-swarm"
        count={360}
        size={1.9}
        color="#A5EAF7"
        accentColor="#35D5F2"
        spread={78}
        speed={0.85}
        swirl={0.55}
        depth={0.6}
        wander={0.4}
        idle="roam"
        clickEffect="pulse"
        targets="a, button"
      >
        {children}
      </SwarmCursor>
    </Suspense>
  );
};

export const Contact = () => {
  const { t } = useLang();
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const linkedinHandle = profile.linkedin.replace('https://www.', '');
  const githubHandle = profile.github.replace('https://', '');

  return (
    <section id="contact" className="section section-base contact" aria-labelledby="contact-title" data-trace>
      <div className="wrap">
        <div className="contact-panel">
          <Swarm>
            <div className="contact-inner">
              <h2 id="contact-title">{t.contact.title}</h2>
              <p className="contact-body">{t.contact.body}</p>
              <a className="contact-email" href={`mailto:${profile.email}`} dir="ltr">
                {profile.email}
              </a>
              <div className="contact-actions">
                <a className="btn btn-primary" href={`mailto:${profile.email}`}>
                  <Icon name="mail" />
                  {t.contact.email}
                </a>
                <button type="button" className="btn btn-glass" onClick={copy}>
                  <Icon name={copied ? 'check' : 'copy'} />
                  <span aria-live="polite">{copied ? t.contact.copied : t.contact.copy}</span>
                </button>
              </div>
              <ul className="contact-links">
                <li>
                  <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                    <Icon name="linkedin" />
                    <span dir="ltr">{linkedinHandle}</span>
                  </a>
                </li>
                <li>
                  <a href={profile.github} target="_blank" rel="noopener noreferrer">
                    <Icon name="github" />
                    <span dir="ltr">{githubHandle}</span>
                  </a>
                </li>
                <li className="contact-place">
                  <Icon name="pin" />
                  <span>
                    {t.contact.location} {t.contact.locationValue}
                  </span>
                </li>
              </ul>
            </div>
          </Swarm>
        </div>
      </div>
    </section>
  );
};
