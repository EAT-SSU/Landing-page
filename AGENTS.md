# AGENTS.md

이 저장소에서 작업하는 모든 에이전트(Claude, Codex, Cursor 등)와 사람이 따르는 규칙입니다.

## 배포 (Vercel)

- **프로덕션 배포는 반드시 기본 브랜치(`develop`)에서만 합니다.**
  - Vercel 프로젝트의 Production Branch는 `develop`입니다. `develop`에 머지되면 Vercel Git 연동이 자동으로 프로덕션에 배포합니다.
  - PR 브랜치·기능 브랜치를 프로덕션(`target: production`, `vercel --prod`, 수동 Promote 등)으로 배포하지 마세요. 사용자가 명시적으로 요청해도 먼저 이 규칙을 알리고 확인을 받으세요.
  - PR 브랜치는 Vercel이 자동으로 만드는 **Preview 배포**로만 확인합니다.
- 변경 사항을 사이트에 반영하려면: 작업 브랜치 → PR → `develop`에 머지 → 자동 배포.

## 브랜치·PR

- 기본 브랜치는 `develop`입니다. `develop`에 직접 푸시하지 말고 PR로 머지합니다.

## 프로젝트 구조

- Vite + React + TypeScript 정적 사이트. 환경 변수·비밀 값 없음 (커밋 금지).
- 문구·링크·이미지: `src/content.ts`, 디자인 토큰: `src/styles/tokens.css`. 자세한 내용은 `README.md` 참고.
- 확인: `npm run build` 가 통과해야 합니다.
