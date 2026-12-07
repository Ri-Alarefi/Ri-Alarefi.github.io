import { useLang } from '../i18n';
import { Icon } from './Icon';
import { Section } from './Section';

export const Labs = () => {
  const { t } = useLang();
  return (
    <Section id="labs" title={t.labs.title} intro={t.labs.intro} tone="raised">
      <div className="labs">
        {t.labs.items.map((item, i) => (
          <article key={item.title} className="glass lab">
            <div className="lab-head">
              <span className="pillar-icon">
                <Icon name={i === 0 ? 'globe' : 'flask'} size={22} />
              </span>
              <span className="lab-status">
                <span className={i === 0 ? 'live-dot' : 'still-dot'} aria-hidden="true" />
                {item.status}
              </span>
            </div>
            <h3>{item.title}</h3>
            <ul className="lab-tools" dir="ltr">
              {item.tools.map(tool => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
            <p>{item.body}</p>
          </article>
        ))}
      </div>
      <p className="labs-note">{t.labs.note}</p>
    </Section>
  );
};
