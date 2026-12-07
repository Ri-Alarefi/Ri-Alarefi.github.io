import { profile } from '../content/profile';
import { useLang } from '../i18n';
import { Icon } from './Icon';

export const Footer = () => {
  const { t } = useLang();
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <p>
          © {new Date().getFullYear()} {t.footer.rights}
        </p>
        <p className="footer-note">
          {t.footer.built} {t.footer.credit}
        </p>
        <div className="footer-links">
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <Icon name="linkedin" />
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <Icon name="github" />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email">
            <Icon name="mail" />
          </a>
        </div>
      </div>
    </footer>
  );
};
