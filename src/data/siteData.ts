export type PageId = 'home' | 'about' | 'program' | 'facility' | 'consult' | 'free';

export const SITE_LINKS = {
  phone: '010-2729-4827',
  phoneHref: 'tel:01027294827',
  kakao: 'https://open.kakao.com/o/s7udHIWi',
  talk: 'https://talk.naver.com/wj7gfn3',
  blog: 'https://m.blog.naver.com/marx0408',
  form: 'https://forms.gle/wbQTuSyichkaZDn59',
  naverMap:
    'https://map.naver.com/p/search/%EC%88%9C%EC%B2%9C%EC%8B%9C%20%ED%95%B4%EB%A3%A1%EB%A9%B4%20%EC%8B%A0%EB%8C%802%EA%B8%B8%2013',
  address: '전남 순천시 해룡면 신대2길 13, 3층',
};

export const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: '홈' },
  { id: 'about', label: '스팅 소개' },
  { id: 'program', label: '프로그램·시간표' },
  { id: 'facility', label: '시설·오시는 길' },
  { id: 'consult', label: '상담 게시판' },
  { id: 'free', label: '자유게시판' },
];

export const HOME_TABS = [
  {
    title: '의지에 기대지 않는 4대 기본 관리',
    shortTitle: '철저한 4대 기본 관리',
    shortSub: '교시제 · 출결 · 핸드폰 수거 · 졸음 관리',
    desc: '1~9교시 실전형 교시제와 출결 통제, 등원 시 핸드폰 의무 수거, 상주 관리자의 실시간 졸음 관리로 순공 시간을 확실하게 지켜냅니다.',
    pills: ['#교시중_이동금지', '#스마트폰_의무반납_졸음관리'],
    img: './images/3d-focus-system.jpg',
  },
  {
    title: '과목별 전담 학습 멘토 & 1:1 입시 컨설팅',
    shortTitle: '과목별 전담 멘토 & 입시컨설팅',
    shortSub: '국·영·수·통사·통과 1:1 질의응답 및 로드맵',
    desc: '국·영·수·통합사회·통합과학 전담 멘토가 개인별 커리큘럼과 일간·주간 피드백, 1:1 질의응답을 맡고 김경민 입시연구소가 수시·정시 로드맵을 제시합니다.',
    pills: ['#국영수_통사통과_전담멘토', '#김경민입시연구소_1대1컨설팅'],
    img: './images/3d-admissions-roadmap.jpg',
  },
  {
    title: '방음 특화 설계 & 자체 영어 특화 콘텐츠',
    shortTitle: '방음 특화 설계 & 자체 영어 콘텐츠',
    shortSub: '이중문 방음 공간 · 기출 영단어장 · AI 자료',
    desc: '이중문 완충 공간과 창문·바닥 방음 시공으로 완벽한 몰입 환경을 만들고, 최근 2~3개년 기출 영단어장과 AI 맞춤 영어 학습 자료를 제공합니다.',
    pills: ['#이중문_방음특화_학습실', '#자체기출영단어장_AI맞춤자료'],
    img: './images/3d-english-ai.jpg',
  },
];

export const SPACE_CARDS = [
  {
    title: '1인 몰입 지정석',
    desc: '넓은 책상 · 눈이 편안한 개별 조명 · 쾌적한 시스템 냉난방',
    img: './images/3d-study-cubicle-centered.jpg',
  },
  {
    title: '이중문 방음 완충 공간',
    desc: '외부 소음과 생활 소음을 차단하는 이중문 · 저소음 바닥재',
    img: './images/3d-soundproof-zone.jpg',
  },
  {
    title: '1:1 멘토링 · 입시 컨설팅',
    desc: '전담 멘토 질의응답 및 김경민 입시연구소 맞춤 로드맵',
    img: './images/3d-mentoring.jpg',
  },
];

export const TIMETABLE = [
  { period: '1교시', time: '09:00 ~ 10:10', duration: '70분', note: '예비종 착석 완료', meal: false },
  { period: '2교시', time: '10:30 ~ 12:00', duration: '90분', note: '쉬는시간 20분', meal: false },
  { period: '점심시간', time: '12:00 ~ 13:10', duration: '70분', note: '식사 및 휴식', meal: true },
  { period: '3교시', time: '13:10 ~ 14:20', duration: '70분', note: '오후 집중 학습', meal: false },
  { period: '4교시', time: '14:40 ~ 16:00', duration: '80분', note: '쉬는시간 20분', meal: false },
  { period: '5교시', time: '16:20 ~ 17:40', duration: '80분', note: '쉬는시간 20분', meal: false },
  { period: '저녁시간', time: '17:40 ~ 18:50', duration: '70분', note: '식사 및 휴식', meal: true },
  { period: '6교시', time: '18:50 ~ 19:50', duration: '60분', note: '야간 집중 학습', meal: false },
  { period: '7교시', time: '20:00 ~ 20:50', duration: '50분', note: '쉬는시간 10분', meal: false },
  { period: '8교시', time: '21:10 ~ 22:10', duration: '60분', note: '쉬는시간 20분', meal: false },
  { period: '9교시', time: '22:20 ~ 23:10', duration: '50분', note: '하루 학습 마무리', meal: false },
];
