import { hero } from '../content';
import Button from './Button';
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
        <Button href={hero.cta.href}>{hero.cta.label}</Button>
      </div>
      <img className={styles.image} src={hero.image} alt={hero.imageAlt} width={565} height={577} fetchPriority="high" />
    </section>
  );
}
