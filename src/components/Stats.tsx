import { stats } from '../content';
import SectionTitle from './SectionTitle';
import styles from './Stats.module.css';

/** Figma 56:4356 — 숫자로 보는 EAT-SSU */
export default function Stats() {
  return (
    <section className={styles.stats} aria-labelledby="stats-title">
      <SectionTitle id="stats-title" title={stats.title} subtitle={stats.subtitle} />
      <div className={styles.body}>
        <dl className={styles.list}>
          {stats.items.map((item) => (
            <div key={item.label} className={styles.item}>
              <dt className={styles.label}>{item.label}</dt>
              <dd className={styles.value}>
                <span className={styles.number}>{item.value}</span>
                <span className={styles.unit}>{item.unit}</span>
              </dd>
              <dd className={styles.desc}>
                {item.description.map((line, i) => (
                  <span key={i}>{line}</span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
        <p className={styles.caption}>{stats.caption}</p>
      </div>
    </section>
  );
}
