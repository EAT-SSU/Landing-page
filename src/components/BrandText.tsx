import { Fragment } from 'react';

const BRAND = /(EAT-SSU)/;

/** 'EAT-SSU'가 하이픈에서 줄바꿈되지 않도록 묶어 줍니다. */
export default function BrandText({ children }: { children: string }) {
  return (
    <>
      {children.split(BRAND).map((part, i) =>
        part === 'EAT-SSU' ? (
          <span key={i} style={{ whiteSpace: 'nowrap' }}>
            {part}
          </span>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}
