# EAT-SSU 랜딩 페이지

숭실대학교 식생활 플랫폼 EAT-SSU의 소개 페이지입니다.
Figma 디자인을 기준으로 만들었습니다.

- Vite + React + TypeScript, CSS Modules
- 폰트: [Pretendard](https://github.com/orioncactus/pretendard) (npm 패키지로 직접 포함, 외부 CDN 없음)
- 정적 사이트라서 환경 변수나 서버가 필요 없습니다.

## 실행

```bash
npm install
npm run dev      # 개발 서버
npm run build    # dist/ 에 정적 파일 생성
npm run preview  # 빌드 결과 확인
```

## 배포 (Vercel)

저장소를 Vercel에 연결하면 `vercel.json` 설정대로 `npm run build` → `dist/` 를 배포합니다. 환경 변수는 필요 없습니다.

## 디자인이 바뀌었을 때 고치는 곳

| 바뀐 것 | 파일 |
| --- | --- |
| 문구, 링크, 리뷰, FAQ, 통계 숫자 | `src/content.ts` |
| 색, 폰트 크기, 그림자, 둥글기 | `src/styles/tokens.css` |
| 이미지 | `src/assets/**` (같은 이름으로 덮어쓰기). 로고는 SVG, 나머지는 Figma에서 2배율로 내보내 WebP/PNG로 저장 |
| 섹션 레이아웃 | `src/components/<섹션>.tsx` / `.module.css` |

각 컴포넌트 주석에 대응하는 Figma 노드 id가 적혀 있습니다.

## 아직 정해지지 않은 것 (TODO)

- **FAQ 답변**: 5번째 질문만 답변이 있고 나머지 5개는 "답변을 준비하고 있어요."로 표시됩니다 → `faq.items[].answer`
- **모바일 디자인**: Figma에 데스크톱(1440)만 있어 태블릿·모바일 배치는 임의로 정했습니다.

## 링크

`src/content.ts`의 `links`에 모여 있고, EAT-SSU 공식 GitHub(프로필 README, Android `strings.xml`, iOS `TextLiteral.swift`)에서 가져왔습니다.

- 앱 다운로드 / 잇슈에서 찾아보기: iPhone·iPad는 App Store, Android는 Google Play로 바로 이동하고, PC에서는 두 스토어 중 고르는 메뉴가 열립니다.
- 합류 하러 가기: 노션 리크루팅 페이지
- 이용약관 · 개인정보처리방침: EAT-SSU/Docs 위키
- 문의하기: 카카오톡 채널, 인스타그램: @eatssu.official

## 동작

- 헤더: 스크롤하면 반투명 민트 배경으로 바뀝니다 (Figma "스크롤 시" 프레임).
- 기능 소개: 가운데 카드가 강조되고 4초마다 다음 카드로 넘어갑니다. 카드를 누르거나(모바일은 좌우로 밀어) 바꿀 수 있습니다.
- 리뷰: 천천히 옆으로 흐르고, 마우스를 올리면 멈춥니다.
- FAQ: 질문을 누르면 열리고 닫힙니다.
- 움직임 줄이기(`prefers-reduced-motion`) 설정 시 자동 넘김과 흐름이 꺼집니다.
