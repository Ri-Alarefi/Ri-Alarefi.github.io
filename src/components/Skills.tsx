import { useLang } from '../i18n';
import { Section } from './Section';

export const Skills = () => {
  const { t } = useLang();
  return (
    <Section id="skills" title={t.skills.title} intro={t.skills.intro}>
      <div className="skills">
        {t.skills.groups.map(g => (
          <div key={g.title} className="skill-group">
            <h3>{g.title}</h3>
            <ul>
              {g.items.map(item => (
                <li key={item} dir="auto">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="languages">
        <h3>{t.skills.languagesTitle}</h3>
        <ul>
          {t.skills.languages.map(l => (
            <li key={l.name}>
              <strong>{l.name}</strong>
              <span>{l.level}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
};
