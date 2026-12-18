import type { ReactNode } from 'react';
import styles from './Button.module.css';

type Props = {
  href: string;
  children: ReactNode;
  external?: boolean;
  /** 리크루팅 버튼의 반짝이는 효과 */
  pulse?: boolean;
  size?: 'md' | 'sm';
};

/** Figma: Button 9:1712 */
export default function Button({ href, children, external, pulse, size = 'md' }: Props) {
  const className = [styles.button, pulse && styles.pulse, size === 'sm' && styles.sm].filter(Boolean).join(' ');
  return (
    <a className={className} href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      {children}
    </a>
  );
}
