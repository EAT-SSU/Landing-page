import { recruit } from '../content';
import Button from './Button';
import BrandText from './BrandText';
import styles from './Recruit.module.css';

/** Figma 56:6257 — 팀원 모집 */
export default function Recruit() {
  return (
    <section className={styles.recruit} aria-labelledby="recruit-title">
      <div className={styles.copy}>
        <h2 id="recruit-title" className={styles.title}>
          <BrandText>{recruit.title}</BrandText>
        </h2>
        <p className={styles.subtitle}>{recruit.subtitle}</p>
      </div>
      <Button href={recruit.cta.href} external={recruit.cta.external} pulse>
        {recruit.cta.label}
      </Button>
    </section>
  );
}
