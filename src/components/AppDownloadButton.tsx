import { useEffect, useId, useRef, useState } from 'react';
import { stores } from '../content';
import buttonStyles from './Button.module.css';
import styles from './AppDownloadButton.module.css';

type Platform = 'ios' | 'android' | 'other';

/** macOS·iOS(iPadOS 포함) → 'ios', Windows·Android → 'android', 그 외 → 'other' */
function detectPlatform(): Platform {
  const ua = navigator.userAgent;
  if (/android/i.test(ua) || /Windows/i.test(ua)) return 'android';
  if (/iPhone|iPad|iPod|Macintosh|Mac OS X/i.test(ua)) return 'ios';
  return 'other';
}

/**
 * 앱 다운로드 버튼 (기능명세서 3장). 사용 환경에 맞는 스토어로 바로 이동하고,
 * 판별할 수 없는 환경(Linux 등)에서는 App Store / Google Play 중 고르는 메뉴를 엽니다.
 */
export default function AppDownloadButton({ label, align = 'start' }: { label: string; align?: 'start' | 'end' }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const onClick = () => {
    const platform = detectPlatform();
    const store = stores.find((s) => s.key === platform);
    if (store) {
      window.open(store.href, '_blank', 'noopener');
    } else {
      setOpen((v) => !v);
    }
  };

  return (
    <div ref={rootRef} className={styles.root}>
      <button type="button" className={buttonStyles.button} aria-expanded={open} aria-controls={menuId} onClick={onClick}>
        {label}
      </button>
      <ul id={menuId} className={`${styles.menu} ${align === 'end' ? styles.end : ''}`} hidden={!open}>
        {stores.map((s) => (
          <li key={s.key}>
            <a href={s.href} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
