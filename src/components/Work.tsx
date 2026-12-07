import { useLang } from '../i18n';
import { spotlight } from './Expertise';
import { Section } from './Section';

// Planned route (dashed), GPS check-ins (dots) and one stop with no matching check-in (ringed):
// a picture of what the reconciliation tool looks for. Purely illustrative.
const RouteFigure = () => {
  const stops = [
    [40, 150], [120, 70], [215, 118], [300, 52], [380, 128]
  ];
  const pings = [
    [46, 142], [113, 76], [126, 64], [222, 124], [374, 120], [386, 134]
  ];
  return (
    <svg className="route-figure" viewBox="0 0 420 190" aria-hidden="true" focusable="false">
      <polyline points={stops.map(p => p.join(',')).join(' ')} fill="none" stroke="rgba(165,234,247,.35)" strokeWidth="1.5" strokeDasharray="5 6" />
      {stops.map(([x, y], i) => (
        <circle key={`s${i}`} cx={x} cy={y} r="6" fill="#101827" stroke="rgba(165,234,247,.55)" strokeWidth="1.3" />
      ))}
      {pings.map(([x, y], i) => (
        <circle key={`p${i}`} cx={x} cy={y} r="2.4" fill="#A5EAF7" opacity=".85" />
      ))}
      <circle cx="300" cy="52" r="15" fill="none" stroke="#35D5F2" strokeWidth="1.4" />
      <circle cx="300" cy="52" r="22" fill="none" stroke="rgba(53,213,242,.25)" strokeWidth="1" />
    </svg>
  );
};

export const Work = () => {
  const { t } = useLang();
  return (
    <Section id="work" title={t.work.title} intro={t.work.intro}>
      <div className="bento">
        {t.work.items.map((item, i) => (
          <article key={item.title} className={`glass work-card spot${item.lead ? ' is-lead' : ''} w${i}`} onPointerMove={spotlight}>
            <span className="badge">{item.badge}</span>
            {item.lead ? <RouteFigure /> : null}
            <h3 dir="auto">{item.title}</h3>
            <p>{item.body}</p>
            <ul className="tags" aria-label="Technologies">
              {item.tags.map(tag => (
                <li key={tag} dir="auto">
                  {tag}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
};
