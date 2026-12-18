import { partners } from '../content';
import styles from './Partners.module.css';

/** Figma 9:1723 — 제휴 로고 3개 */
export default function Partners() {
  return (
    <section id="partners" className={styles.partners} aria-label="함께하는 곳">
      <ul className={styles.list}>
        {partners.map((p) => (
          <li key={p.name}>
            <img src={p.image} alt={p.name} width={p.width} height={p.height} loading="lazy" />
          </li>
        ))}
      </ul>
    </section>
  );
}
