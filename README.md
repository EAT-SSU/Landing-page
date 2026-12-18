# EAT-SSU 랜딩 페이지

숭실대학교 식생활 플랫폼 EAT-SSU의 소개 페이지입니다.
Figma 디자인을 기준으로 만들었습니다.

- Vite + React + TypeScript, CSS Modules
- 폰트: [Pretendard](https://github.com/orioncactus/pretendard) (npm 패키지로 직접 포함, 외부 CDN 없음)
- 정적 사이트라서 환경 변수나 서버가 필요 없습니다.

## 화면

| 데스크톱 (1440px) | 모바일 |
| --- | --- |
| <img src="docs/screenshots/desktop.webp" alt="데스크톱 첫 화면" width="560"> | <img src="docs/screenshots/mobile.webp" alt="모바일 첫 화면" width="220"> |

<details>
<summary>데스크톱 전체 페이지 보기</summary>

<img src="docs/screenshots/desktop-full.webp" alt="데스크톱 전체 페이지">

</details>

## 실행

```bash
npm install
npm run dev      # 개발 서버
npm run build    # dist/ 에 정적 파일 생성
npm run preview  # 빌드 결과 확인
```

## 배포 (Vercel)

Vercel 프로젝트가 이 저장소와 연결되어 있고, **기본 브랜치 `develop`에 머지될 때만 프로덕션에 배포**됩니다. PR 브랜치는 Preview 배포로만 확인합니다. 규칙은 `AGENTS.md`를 따르세요. 환경 변수는 필요 없습니다.

## 디자인이 바뀌었을 때 고치는 곳

| 바뀐 것 | 파일 |
| --- | --- |
| 문구, 링크, 리뷰, FAQ, 통계 숫자 | `src/content.ts` |
| 색, 폰트 크기, 그림자, 둥글기 | `src/styles/tokens.css` |
| 이미지 | `src/assets/**` (같은 이름으로 덮어쓰기). 로고는 SVG, 나머지는 Figma에서 2배율로 내보내 WebP/PNG로 저장 |
| 섹션 레이아웃 | `src/components/<섹션>.tsx` / `.module.css` |

각 컴포넌트 주석에 대응하는 Figma 노드 id가 적혀 있습니다.

## 아직 정해지지 않은 것 (TODO)

- **모바일 디자인**: Figma에 데스크톱(1440)만 있어 태블릿·모바일 배치는 임의로 정했습니다.

## 링크

`src/content.ts`의 `links`에 모여 있고, 랜딩페이지 기능명세서(2026-11-22 편집본)를 따릅니다.

- 앱 다운로드 / 잇슈에서 찾아보기: macOS·iPhone·iPad는 App Store, Windows·Android는 Google Play로 새 탭에서 열리고, 판별할 수 없는 환경(Linux 등)에서는 두 스토어 중 고르는 메뉴가 열립니다.
- 합류 하러 가기: 노션 리크루팅 페이지
- 이용약관 · 개인정보처리방침: EAT-SSU 노션 페이지
- 문의하기: 카카오톡 채널, 인스타그램: @eatssu.official

## 동작

- 헤더: 스크롤하면 반투명 민트 배경으로 바뀝니다 (Figma "스크롤 시" 프레임).
- 기능 소개: 가운데 카드가 강조되고 4초마다 다음 카드로 넘어갑니다. 카드를 누르거나(모바일은 좌우로 밀어) 바꿀 수 있습니다.
- 리뷰: 천천히 옆으로 흐르고, 마우스를 올리면 멈춥니다.
- FAQ: 질문을 누르면 열리고 닫힙니다.
- 움직임 줄이기(`prefers-reduced-motion`) 설정 시 자동 넘김과 흐름이 꺼집니다.
