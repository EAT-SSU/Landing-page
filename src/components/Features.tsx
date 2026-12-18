import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { features } from '../content';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import SectionTitle from './SectionTitle';
import styles from './Features.module.css';

/**
 * Figma 56:4355 — 앱 화면 카드 5개. 가운데 카드가 강조(Focus=on)되고
 * 일정 시간마다 다음 카드로 넘어갑니다. 카드를 누르거나 좌우로 밀어도 바뀝니다.
 */
export default function Features() {
  const { items, initialIndex, autoplayMs } = features;
  const [active, setActive] = useState(initialIndex);
  const [paused, setPaused] = useState(false);
  const reducedMotion = usePrefersReducedMotion();
  const touchStartX = useRef<number | null>(null);

  const go = useCallback((delta: number) => setActive((i) => (i + delta + items.length) % items.length), [items.length]);

  useEffect(() => {
    if (!autoplayMs || paused || reducedMotion) return;
    const id = window.setInterval(() => {
      if (!document.hidden) go(1);
    }, autoplayMs);
    return () => window.clearInterval(id);
  }, [autoplayMs, paused, reducedMotion, go, active]);

  return (
    <section className={styles.features} aria-labelledby="features-title">
      <SectionTitle id="features-title" title={features.title} subtitle={features.subtitle} />
      <div
        className={styles.viewport}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0].clientX;
          setPaused(true);
        }}
        onTouchEnd={(e) => {
          const start = touchStartX.current;
          touchStartX.current = null;
          setPaused(false);
          if (start === null) return;
          const dx = e.changedTouches[0].clientX - start;
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
        }}
      >
        <ul className={styles.track} style={{ '--active': active } as CSSProperties}>
          {items.map((item, i) => {
            const isActive = i === active;
            return (
              <li key={item.key} className={`${styles.card} ${isActive ? styles.active : ''}`}>
                <button
                  type="button"
                  className={styles.cardButton}
                  onClick={() => setActive(i)}
                  aria-current={isActive ? 'true' : undefined}
                  aria-label={`${item.title} 화면 보기`}
                >
                  <img className={styles.screen} src={item.image} alt={item.imageAlt} width={390} height={844} loading="lazy" />
                </button>
                <div className={styles.text}>
                  <h3 className={styles.title}>{item.title}</h3>
                  <p className={styles.desc}>
                    {item.description.map((line, j) => (
                      <span key={j}>{line}</span>
                    ))}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
