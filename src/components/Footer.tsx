import { footer } from '../content';
import styles from './Footer.module.css';

/** Figma 56:6269 */
export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <p className={styles.tagline}>{footer.tagline}</p>
            <p className={styles.name}>{footer.name}</p>
          </div>
          <nav aria-label="바닥글">
            <ul className={styles.links}>
              {footer.links.map((link) => (
                <li key={link.label}>
                  <a href={link.href} {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <hr className={styles.divider} />
        <p className={styles.copyright}>
          {footer.copyright.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </p>
      </div>
    </footer>
  );
}
