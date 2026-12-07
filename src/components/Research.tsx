import { useLang } from '../i18n';

export const Research = () => {
  const { t } = useLang();
  const r = t.research;
  return (
    <section id="research" className="section section-base research" aria-labelledby="research-title" data-trace>
      <div className="wrap">
        <div className="research-panel glass">
          <header className="research-head">
            <h2 id="research-title" className="research-kicker">
              {r.section}
            </h2>
            <p className="research-title" dir="ltr" lang="en">
              {r.title}
            </p>
            <p className="research-status">
              <span className="still-dot" aria-hidden="true" />
              {r.status}
            </p>
          </header>
          <div className="research-grid">
            <div className="research-body">
              {r.paragraphs.map(p => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
            <aside className="research-side">
              <h3>{r.questionsTitle}</h3>
              <ol>
                {r.questions.map(q => (
                  <li key={q}>{q}</li>
                ))}
              </ol>
              <h3>{r.whyTitle}</h3>
              <p>{r.why}</p>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
};
