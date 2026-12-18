import { hero } from '../content';
import AppDownloadButton from './AppDownloadButton';
import BrandText from './BrandText';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section id="top" className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.text}>
        <div className={styles.copy}>
          <h1 id="hero-title" className={styles.title}>
            {hero.titleLines.map((line) => (
              <span key={line}>
                <BrandText>{line}</BrandText>
              </span>
            ))}
          </h1>
          <p className={styles.subtitle}>{hero.subtitle}</p>
        </div>
        <AppDownloadButton label={hero.cta.label} />
      </div>
      <a href="#partners" className={styles.scrollCue} aria-label="다음 섹션으로 이동">
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <path d="M11 11l9 8 9-8M11 21l9 8 9-8" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
      <img className={styles.image} src={hero.image} alt={hero.imageAlt} width={565} height={577} fetchPriority="high" />
    </section>
  );
}
