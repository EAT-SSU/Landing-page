const STAR = 'M12 2.5l2.94 6.26 6.81.77-5.07 4.62 1.38 6.72L12 17.46l-6.06 3.41 1.38-6.72L2.25 9.53l6.81-.77L12 2.5z';

/** Figma 14:4037 — 별 5개, 24px, 간격 4 */
export default function StarRating({ value, className }: { value: number; className?: string }) {
  return (
    <svg className={className} width="136" height="24" viewBox="0 0 136 24" role="img" aria-label={`별점 5점 만점에 ${value}점`}>
      {Array.from({ length: 5 }, (_, i) => (
        <path key={i} d={STAR} transform={`translate(${i * 28} 0)`} fill={i < value ? 'currentColor' : '#DEDEDE'} />
      ))}
    </svg>
  );
}
