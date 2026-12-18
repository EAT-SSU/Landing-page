import { useId, useState } from 'react';
import { faq } from '../content';
import SectionTitle from './SectionTitle';
import styles from './Faq.module.css';

/** Figma 56:6256 + 컴포넌트 FQA(55:1535 닫힘 / 55:1534 열림) */
export default function Faq() {
  const [open, setOpen] = useState<Set<number>>(() => new Set(faq.initialOpenIndex >= 0 ? [faq.initialOpenIndex] : []));
  const baseId = useId();

  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <section className={styles.faq} aria-labelledby="faq-title">
      <div className={styles.titleCol}>
        <SectionTitle id="faq-title" title={faq.title} subtitle={faq.subtitle} align="left" />
      </div>
      <ul className={styles.list}>
        {faq.items.map((item, i) => {
          const isOpen = open.has(i);
          const buttonId = `${baseId}-q${i}`;
          const panelId = `${baseId}-a${i}`;
          return (
            <li key={item.question} className={`${styles.item} ${isOpen ? styles.open : ''}`}>
              <h3 className={styles.heading}>
                <button
                  id={buttonId}
                  type="button"
                  className={styles.question}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggle(i)}
                >
                  <span className={styles.badge} aria-hidden="true">
                    Q
                  </span>
                  <span className={styles.questionText}>{item.question}</span>
                  <span className={styles.icon} aria-hidden="true">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                      <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                    </svg>
                  </span>
                </button>
              </h3>
              <div id={panelId} role="region" aria-labelledby={buttonId} className={styles.panel} hidden={!isOpen}>
                <div className={styles.answer}>
                  {item.answer ? (
                    item.answer.map((p, j) => <p key={j}>{p}</p>)
                  ) : (
                    // TODO(copy): 디자인에 답변이 아직 없습니다.
                    <p className={styles.pending} data-placeholder="faq-answer">
                      {faq.pendingAnswer}
                    </p>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
