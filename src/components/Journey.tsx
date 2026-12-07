import { useLang } from '../i18n';
import { Section } from './Section';

export const Journey = () => {
  const { t } = useLang();
  return (
    <Section id="journey" title={t.journey.title} tone="raised">
      <ol className="timeline">
        {t.journey.items.map(item => (
          <li key={item.title} className="t-item">
            <p className="t-date">{item.date}</p>
            <div className="t-body">
              <h3>{item.title}</h3>
              {item.org ? <p className="t-org">{item.org}</p> : null}
              {item.body ? <p>{item.body}</p> : null}
              {item.points ? (
                <ul>
                  {item.points.map(p => (
                    <li key={p.slice(0, 30)}>{p}</li>
                  ))}
                </ul>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
};
