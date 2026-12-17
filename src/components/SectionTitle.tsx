import BrandText from './BrandText';
import styles from './SectionTitle.module.css';

type Props = {
  id?: string;
  title: string;
  subtitle: string;
  align?: 'center' | 'left';
};

/** 섹션 공통 제목: Display + Body1(보조색), 간격 20 */
export default function SectionTitle({ id, title, subtitle, align = 'center' }: Props) {
  return (
    <div className={`${styles.wrap} ${align === 'left' ? styles.left : ''}`}>
      <h2 id={id} className={styles.title}>
        <BrandText>{title}</BrandText>
      </h2>
      <p className={styles.subtitle}>{subtitle}</p>
    </div>
  );
}
