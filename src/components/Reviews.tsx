import { reviews, type Review } from '../content';
import SectionTitle from './SectionTitle';
import StarRating from './StarRating';
import styles from './Reviews.module.css';

function ReviewCard({ review }: { review: Review }) {
  return (
    <article className={styles.card}>
      <h3 className={styles.label}>{review.label}</h3>
      <div className={styles.body}>
        <div className={styles.meta}>
          <StarRating value={review.rating} className={styles.stars} />
          <p className={styles.byline}>
            <span>{review.date}</span>
            <span className={styles.dot} aria-hidden="true" />
            <span>{review.name}</span>
          </p>
        </div>
        <p className={styles.content}>{review.content}</p>
      </div>
    </article>
  );
}

/**
 * Figma 56:6255 — 리뷰 카드가 화면 밖까지 이어지는 줄.
 * 디자인에 동작이 정의되어 있지 않아 천천히 흐르는 마퀴로 구현했습니다 (마우스를 올리면 멈춤).
 */
export default function Reviews() {
  return (
    <section className={styles.reviews} aria-labelledby="reviews-title">
      <SectionTitle id="reviews-title" title={reviews.title} subtitle={reviews.subtitle} />
      <div className={styles.viewport}>
        <ul className={styles.track}>
          {reviews.items.map((r) => (
            <li key={r.label}>
              <ReviewCard review={r} />
            </li>
          ))}
          {/* 끊김 없이 이어지도록 한 번 더 그립니다. 스크린 리더에는 숨김 */}
          {reviews.items.map((r) => (
            <li key={`dup-${r.label}`} aria-hidden="true" className={styles.duplicate}>
              <ReviewCard review={r} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
