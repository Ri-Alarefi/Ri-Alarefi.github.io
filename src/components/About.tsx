import { profile } from '../content/profile';
import { useLang } from '../i18n';

export const About = () => {
  const { t } = useLang();
  return (
    <section id="about" className="section section-base about" aria-labelledby="about-title" data-trace>
      <div className="wrap about-grid">
        <figure className="portrait">
          <div className="portrait-frame">
            <picture>
              <source type="image/webp" srcSet={`${profile.photo.small} 480w, ${profile.photo.webp} 570w`} sizes="(max-width: 760px) 80vw, 420px" />
              <img src={profile.photo.jpg} width={profile.photo.width} height={profile.photo.height} alt={t.about.photoAlt} loading="lazy" decoding="async" />
            </picture>
          </div>
        </figure>
        <div className="about-text">
          <h2 id="about-title">{t.about.title}</h2>
          {t.about.body.map(p => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
      </div>
      <div className="wrap">
        <dl className="facts">
          {t.about.facts.map(f => (
            <div key={f.label} className="fact">
              <dt dir="ltr">{f.value}</dt>
              <dd>{f.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};
