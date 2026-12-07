import { useEffect, useState } from 'react';
import { useLang } from '../i18n';
import { Icon } from './Icon';

export const Nav = () => {
  const { t, lang, setLang } = useLang();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const toggleLang = () => setLang(lang === 'en' ? 'ar' : 'en');

  return (
    <header className={`nav${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
      <div className="nav-bar">
        <a href="#top" className="nav-brand" onClick={() => setOpen(false)}>
          <span className="nav-mark" aria-hidden="true">
            RA
          </span>
          <span>{t.hero.name}</span>
        </a>
        <nav aria-label={lang === 'ar' ? 'الأقسام' : 'Sections'} className="nav-links" id="nav-links">
          {t.nav.primary.map(id => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
              {t.nav.sections[id]}
            </a>
          ))}
        </nav>
        <div className="nav-tools">
          <button type="button" className="lang-btn" onClick={toggleLang} aria-label={t.nav.switchLangAria} lang={lang === 'en' ? 'ar' : 'en'}>
            {t.nav.switchLang}
          </button>
          <button
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-controls="nav-links"
            aria-label={open ? t.nav.close : t.nav.menu}
            onClick={() => setOpen(v => !v)}
          >
            <Icon name={open ? 'close' : 'menu'} size={20} />
          </button>
        </div>
      </div>
    </header>
  );
};
