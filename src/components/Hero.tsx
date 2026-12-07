import { useLang } from '../i18n';
import { Icon } from './Icon';
import { Topology } from './Topology';

export const Hero = () => {
  const { t } = useLang();
  return (
    <section className="hero" id="top" aria-labelledby="hero-name">
      <div className="hero-stage">
        <Topology />
      </div>
      <div className="wrap hero-inner">
        <p className="hero-status">
          <span className="live-dot" aria-hidden="true" />
          <span>{t.hero.statusLabel}</span>
          <code dir="ltr">{t.hero.statusValue}</code>
        </p>
        <h1 id="hero-name" className="hero-name">
          {t.hero.name}
        </h1>
        <p className="hero-lede">{t.hero.lede}</p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#work">
            {t.hero.primary}
          </a>
          <a className="btn btn-glass" href="#contact">
            {t.hero.secondary}
          </a>
        </div>
        <p className="hero-meta">
          <Icon name="pin" size={16} />
          {t.hero.location}
        </p>
      </div>
    </section>
  );
};
