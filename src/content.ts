/**
 * 랜딩 페이지의 모든 문구·링크·이미지를 모아 둔 파일입니다.
 * Figma 디자인의 문구가 바뀌면 이 파일만 고치면 됩니다.
 *
 *   메인 프레임 3:1332 · 스크롤 상태 56:6882 · 컴포넌트 55:1611 · 앱 화면 56:4323
 *
 * `TODO(copy)`: 디자인에 문구가 아직 없는 곳입니다.
 */

import logo from './assets/brand/logo.svg';
import heroPhones from './assets/hero/phones.webp';
import partnerUniv from './assets/partners/univ.png';
import partnerClubOn from './assets/partners/seoul-club-on.png';
import partnerMySoul from './assets/partners/seoul-my-soul.png';
import screenMenu from './assets/features/menu.webp';
import screenReview from './assets/features/review.webp';
import screenPartnerMap from './assets/features/partner-map.webp';
import screenPartnerSaved from './assets/features/partner-saved.webp';
import screenReviewWrite from './assets/features/review-write.webp';
import updateMultilingual from './assets/updates/multilingual.webp';
import updateGoodPriceMap from './assets/updates/good-price-map.webp';
import updateMenuAlerts from './assets/updates/menu-alerts.webp';

export type Link = { label: string; href: string; external?: boolean };

/** 링크 대상. 출처: 랜딩페이지 기능명세서 (2026-11-22 편집본). */
export const links = {
  appStore: 'https://apps.apple.com/kr/app/eat-ssu/id6472618331',
  playStore: 'https://play.google.com/store/apps/details?id=com.eatssu.android',
  recruit: 'https://eat-ssu.notion.site/1d2eeef75a1681ae800cf6ffa6faa37d',
  terms: 'https://eat-ssu.notion.site/1d2eeef75a16810da03ec33164a99c53',
  privacy: 'https://eat-ssu.notion.site/1d2eeef75a1681d78e0ff7fb3315eb4b',
  // 잇슈 카카오톡 채널
  contact: 'https://pf.kakao.com/_ZlVAn',
  instagram: 'https://www.instagram.com/eatssu.official/',
} as const;

/**
 * 앱 다운로드 버튼 (명세서 3장): macOS·iOS → App Store, Windows·Android → Google Play.
 * 그 밖의 환경(Linux 등)에서는 두 스토어 중 고르는 메뉴를 엽니다.
 */
export const stores = [
  { key: 'ios', label: 'App Store', href: links.appStore },
  { key: 'android', label: 'Google Play', href: links.playStore },
] as const;

export const brand = {
  name: 'EAT-SSU',
  logo,
  logoAlt: 'EAT-SSU',
};

export const header = {
  cta: { label: '앱 다운로드' },
};

export const hero = {
  titleLines: ['오늘 뭐 먹지?', '고민은 EAT-SSU에서 끝.'],
  subtitle: '학식부터 주변 맛집까지. 오늘의 한 끼를 더 쉽게.',
  // 앱 다운로드와 같은 동작 (앱에서 바로 찾아보기)
  cta: { label: '잇슈에서 찾아보기' },
  image: heroPhones,
  imageAlt: 'EAT-SSU 앱의 학식 메뉴 화면과 리뷰 화면',
};

export const partners = [
  { name: 'UNIV', image: partnerUniv, width: 220, height: 97 },
  { name: '서울동아리ON', image: partnerClubOn, width: 220, height: 41 },
  { name: 'SEOUL MY SOUL', image: partnerMySoul, width: 220, height: 40 },
];

export type Feature = {
  key: string;
  title: string;
  /** 줄바꿈은 배열로 나눕니다. */
  description: string[];
  image: string;
  imageAlt: string;
};

export const features = {
  title: '찾고, 비교하고, 선택하고',
  subtitle: '오늘의 메뉴부터 생생한 리뷰까지. 식사 선택에 필요한 정보를 한곳에 모았어요',
  /** 처음 강조되는 카드 (디자인 기준: 제휴 지도) */
  initialIndex: 2,
  /** 자동으로 다음 카드로 넘어가는 간격(ms). 0이면 자동 넘김 없음 */
  autoplayMs: 4000,
  items: [
    {
      key: 'menu',
      title: '오늘의 메뉴는?',
      description: ['교내 모든 식당 메뉴를', '한번에 확인하세요'],
      image: screenMenu,
      imageAlt: '교내 식당별 오늘의 메뉴와 가격, 평점을 보여주는 앱 화면',
    },
    {
      key: 'review',
      title: '학식 후기를 확인해보세요',
      description: ['오늘 메뉴가 고민될 때는', '후기를 확인해 보세요'],
      image: screenReview,
      imageAlt: '오늘의 메뉴 평점과 학생 리뷰를 보여주는 앱 화면',
    },
    {
      key: 'partner-map',
      title: '학과별 제휴 식당을 한 눈에',
      description: ['내 단과대와 학과가 맺은', '제휴 식당을 확인해 보세요'],
      image: screenPartnerMap,
      imageAlt: '지도에서 학과별 제휴 혜택을 보여주는 앱 화면',
    },
    {
      key: 'partner-saved',
      title: '자주 찾는 제휴를 한 곳에',
      description: ['즐겨 찾는 제휴 식당을 찜해두고', '필요할 때 바로 확인해 보세요'],
      image: screenPartnerSaved,
      imageAlt: '찜한 제휴 식당 목록을 보여주는 앱 화면',
    },
    {
      key: 'review-write',
      title: '오늘 메뉴는 어땠나요?',
      description: ['오늘의 메뉴에 대해', '솔직한 후기를 남겨 보세요'],
      image: screenReviewWrite,
      imageAlt: '별점과 추천 메뉴를 고르는 리뷰 작성 화면',
    },
  ] satisfies Feature[],
};

export const stats = {
  title: '숫자로 보는 EAT-SSU',
  subtitle: '학생들의 선택이 모여 만들어진 잇슈의 기록',
  caption: '2026년 11월 기준',
  items: [
    { label: '월간 활성 이용자 MAU', value: '2,000', unit: '명+', description: ['매달 꾸준히', '잇슈를 찾는 사람들'] },
    { label: '누적 학식 메뉴 탐색', value: '5만', unit: '회+', description: ['궁금한 메뉴를', '눌러본 누적 횟수'] },
    { label: '다국어 모드 이용자', value: '200', unit: '명+', description: ['영어 · 일본어 · 베트남어로', '함께해요'] },
  ],
};

export const updates = {
  title: 'EAT-SSU, 이렇게 달라졌어요',
  subtitle: '새롭게 추가된 기능과 업데이트 소식을 확인해보세요',
  // 이미지 안에 문구가 포함되어 있어 alt에 같은 내용을 적어 둡니다.
  items: [
    {
      image: updateMultilingual,
      alt: '다국어 지원으로 편리함을 더했어요. AI가 리뷰를 원하는 언어로 번역해 언어 걱정 없이 정보를 확인할 수 있어요. 마이페이지에서 언어를 변경하고 더 편안하게 서비스를 이용할 수 있어요.',
    },
    {
      image: updateGoodPriceMap,
      alt: '부담없는 한 끼를 찾아보세요. 서울시 착한가격업소를 지도에서 한눈에 확인해 보세요.',
    },
    {
      image: updateMenuAlerts,
      alt: '좋아하는 메뉴를 찜해 보세요. 찜한 메뉴가 학식에 나오는 날 알림으로 알려드려요.',
    },
  ],
};

export type Review = { label: string; date: string; name: string; rating: number; content: string };

export const reviews = {
  title: '먼저 써본 사람들의 이야기',
  subtitle: '잇슈를 경험한 학생들의 솔직한 목소리를 만나보세요',
  items: [
    {
      label: '운영시간과 메뉴를 한눈에',
      date: '2025년 05월 20일',
      name: '하이하요럽',
      rating: 5,
      content: '학식 맨날 뭐나오는지 보기 불편했는데 너무 유용해요 특히 운영시간이랑 메뉴 한눈에 볼 수 있는 기능이 좋은듯',
    },
    {
      label: '학식 고를 땐 리뷰 참고',
      date: '2025년 03월 31일',
      name: '이OO',
      rating: 5,
      content: '숭실대생이라면 깔아야하는 필수 앱 학식 자주 먹는데 후기 참고하기 좋아요',
    },
    {
      label: '여러 식당 정보를 한 번에',
      date: '2024년 10월 24일',
      name: '김OO',
      rating: 5,
      content: '학식, 기식, 도담식당 정보가 다른 웹페이지에 있어서 확인하기 어려웠는데 한번에 확인할 수 있어서 좋아요',
    },
    {
      label: '밥 먹기 전 바로 확인',
      date: '2025년 03월 31일',
      name: 'Zzzzh67',
      rating: 5,
      content: '밥먹기 전에 바로 확인할 수 있어서 좋아요',
    },
    {
      label: '학교 주변 식당 정보까지',
      date: '2023년 11월 28일',
      name: '임OO',
      rating: 5,
      content: '신입생인데 학교주변 식당 정보가 많아서 애용하고 있습니다',
    },
    {
      label: '메뉴와 리뷰로 좋아진 학식 생활',
      date: '2025년 05월 20일',
      name: 'CHO이이',
      rating: 5,
      content: '학식메뉴랑 리뷰정보 볼 수 있어서 학식이용의 질이 너무 좋아졌어요!! 항상 감사드립니다!',
    },
  ] satisfies Review[],
};

export type FaqItem = {
  question: string;
  /** 문단은 배열로 나눕니다. null이면 디자인에 답변이 아직 없는 항목입니다. */
  answer: string[] | null;
};

export const faq = {
  title: '잇슈가 궁금하다면',
  subtitle: '서비스 이용에 관한 궁금증을 해결해 드립니다',
  /** 답변이 정해지지 않은 항목에 보여줄 임시 문구 */
  pendingAnswer: '답변을 준비하고 있어요.',
  /** 처음에 열려 있는 항목 (디자인 기준: 5번째). 없으면 -1 */
  initialOpenIndex: 4,
  items: [
    // 답변 출처: 랜딩페이지 기능명세서 10장
    {
      question: '어떤 학식 정보를 볼 수 있나요?',
      answer: ['교내 식당의 메뉴와 가격을 한눈에 비교하고, 운영시간과 위치까지 확인할 수 있어요.'],
    },
    {
      question: '학식 리뷰는 어떻게 남기나요?',
      answer: ['메뉴의 리뷰 화면에서 별점과 후기를 남길 수 있어요. 오늘 먹은 학식에 대한 솔직한 경험을 나눠주세요.'],
    },
    {
      question: '앱을 열지 않고 메뉴를 확인할 수 있나요?',
      answer: ['홈 화면 위젯으로 식당별 메뉴를 확인하고, 매일 오전 11시 푸시 알림도 받아볼 수 있어요.'],
    },
    {
      question: '우리 학과 제휴 혜택은 어디서 보나요?',
      answer: [
        '제휴 지도에서 내 단과대와 학과의 제휴 매장, 위치, 혜택을 확인할 수 있어요. 네이버지도·카카오맵 버튼을 누르면 해당 가게의 상세정보로 바로 연결돼요.',
      ],
    },
    {
      question: '좋아하는 메뉴가 나오는 날 알림을 받을 수 있나요?',
      answer: [
        '찜 탭에서 메뉴를 검색하거나 오늘 식단에서 골라 찜해두세요.',
        '찜한 메뉴가 나오는 날 알림으로 알려드려요. 알림을 받으려면 푸시 알림을 허용해주세요.',
      ],
    },
    {
      question: '한국어 외에 다른 언어도 지원하나요?',
      answer: [
        '영어, 일본어, 베트남어도 지원해 외국인 유학생과 교환학생도 편하게 이용할 수 있어요. 마이페이지에서 원하는 언어로 바꿔보세요.',
      ],
    },
  ] satisfies FaqItem[],
};

export const recruit = {
  title: 'EAT-SSU와 함께 만들어요',
  subtitle: '지원 안내와 진행 방식은 노션에서 확인할 수 있어요',
  cta: { label: '합류 하러 가기', href: links.recruit, external: true },
};

export const footer = {
  tagline: '숭실대학교 식생활 플랫폼',
  name: 'EAT-SSU',
  links: [
    { label: '이용약관', href: links.terms, external: true },
    { label: '개인정보처리방침', href: links.privacy, external: true },
    { label: '문의하기', href: links.contact, external: true },
    { label: '인스타그램', href: links.instagram, external: true },
  ] satisfies Link[],
  copyright: ['© 2026 EAT-SSU, All rights reserved.', '더 나은 캠퍼스 식생활을 위한 서비스, EAT-SSU'],
};
