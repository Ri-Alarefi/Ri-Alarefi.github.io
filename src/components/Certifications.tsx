import { useMemo, useState } from 'react';
import { certs } from '../content/profile';
import type { CertCategory } from '../content/types';
import { useLang } from '../i18n';
import { Icon } from './Icon';
import { Section } from './Section';

export const Certifications = () => {
  const { t, lang } = useLang();
  const [filter, setFilter] = useState<'all' | CertCategory>('all');
  const fmt = useMemo(() => new Intl.DateTimeFormat(lang === 'ar' ? 'ar-u-nu-latn' : 'en', { month: 'short', year: 'numeric' }), [lang]);
  const shown = certs.filter(c => filter === 'all' || c.cat === filter);

  return (
    <Section id="certifications" title={t.certs.title} intro={t.certs.intro}>
      <div className="cert-bar">
        <div className="segmented" role="group" aria-label={t.certs.title}>
          {t.certs.filters.map(f => (
            <button key={f.key} type="button" aria-pressed={filter === f.key} onClick={() => setFilter(f.key)}>
              {f.label}
            </button>
          ))}
        </div>
        <p className="cert-count" aria-live="polite">
          {t.certs.count(shown.length)}
        </p>
      </div>
      <ul className="cert-list">
        {shown.map(c => (
          <li key={c.title} className="cert-row">
            <div className="cert-main" dir="ltr" lang="en">
              <strong>{c.title}</strong>
              <span>{c.issuer}</span>
            </div>
            <time className="cert-date" dateTime={`${c.year}-${String(c.month).padStart(2, '0')}`}>
              {fmt.format(new Date(c.year, c.month - 1, 1))}
            </time>
            {c.url ? (
              <a className="cert-verify" href={c.url} target="_blank" rel="noopener noreferrer" aria-label={`${t.certs.verify}: ${c.title}`}>
                {t.certs.verify}
                <Icon name="external" size={15} />
              </a>
            ) : (
              <span className="cert-verify is-empty" aria-hidden="true" />
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
};
