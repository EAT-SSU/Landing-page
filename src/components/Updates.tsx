import { updates } from '../content';
import SectionTitle from './SectionTitle';
import styles from './Updates.module.css';

/** Figma 56:5971 — 업데이트 소식 이미지 3장 (문구는 이미지 안에 있음) */
export default function Updates() {
  return (
    <section className={styles.updates} aria-labelledby="updates-title">
      <SectionTitle id="updates-title" title={updates.title} subtitle={updates.subtitle} />
      <ul className={styles.list}>
        {updates.items.map((item) => (
          <li key={item.image}>
            <img className={styles.image} src={item.image} alt={item.alt} width={320} height={569} loading="lazy" />
          </li>
        ))}
      </ul>
    </section>
  );
}
