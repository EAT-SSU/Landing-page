import { useEffect, useState } from 'react';
import { brand, header } from '../content';
import AppDownloadButton from './AppDownloadButton';
import styles from './Header.module.css';

/** 상단 고정 헤더. 스크롤하면 반투명 민트 유리 배경으로 바뀝니다 (Figma 56:6882). */
export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.inner}>
        <a href="#top" className={styles.logo} aria-label={`${brand.name} 홈`}>
          <img src={brand.logo} alt={brand.logoAlt} width={200} height={50} />
        </a>
        <AppDownloadButton label={header.cta.label} align="end" />
      </div>
    </header>
  );
}
