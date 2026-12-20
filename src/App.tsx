import { useEffect, useState } from 'react';
import { ArrowRight, MapPin, Menu, Phone, X } from 'lucide-react';
import { AdminControls, ConsultBoard, FreeBoard } from './components/Boards';
import {
  HOME_TABS,
  NAV_ITEMS,
  SITE_LINKS,
  SPACE_CARDS,
  TIMETABLE,
  type PageId,
} from './data/siteData';

function getPageFromHash(): PageId {
  const hash = window.location.hash.replace('#', '') as PageId;
  return NAV_ITEMS.some((n) => n.id === hash) ? hash : 'home';
}

export default function App() {
  const [page, setPage] = useState<PageId>(getPageFromHash);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const [adminMode, setAdminMode] = useState(false);

  useEffect(() => {
    const onHash = () => setPage(getPageFromHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const goPage = (next: PageId) => {
    setPage(next);
    setMenuOpen(false);
    window.location.hash = next;
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const tabData = HOME_TABS[activeTab];

  return (
    <div className="app-shell">
      {/* 2-Tier Header */}
      <header className="site-header">
        <div className="util-bar">
          <div className="util-inner">
            <div className="util-links">
              <a href={SITE_LINKS.blog} target="_blank" rel="noreferrer">
                김경민 입시연구소
              </a>
            </div>
            <div className="util-links">
              <AdminControls
                adminMode={adminMode}
                setAdminMode={setAdminMode}
                variant="util"
              />
              <span className="util-sep">|</span>
              <button onClick={() => goPage('consult')}>1:1 상담 문의</button>
              <span className="util-sep">|</span>
              <a href={SITE_LINKS.phoneHref}>전화 {SITE_LINKS.phone}</a>
            </div>
          </div>
        </div>

        <div className="gnb-inner">
          <button className="brand" onClick={() => goPage('home')}>
            <img src="./sting-logo.png" alt="STING STUDY CAFE 로고" />
            <div>
              <span className="brand-name">스팅 관리형 독서실 카페</span>
              <span className="brand-sub">STUDY · FOCUS · SUCCESS</span>
            </div>
          </button>

          <nav className="desktop-nav" aria-label="주 메뉴">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                className={`nav-link ${page === item.id ? 'active' : ''}`}
                onClick={() => goPage(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <a
            href={SITE_LINKS.form}
            target="_blank"
            rel="noreferrer"
            className="gnb-cta"
          >
            윈터스쿨 사전예약
          </a>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="메뉴 열기"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
            <span>메뉴</span>
          </button>
        </div>

        {menuOpen && (
          <div className="mobile-drawer">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                className={`nav-link ${page === item.id ? 'active' : ''}`}
                onClick={() => goPage(item.id)}
              >
                {item.label}
              </button>
            ))}
            <a
              href={SITE_LINKS.form}
              target="_blank"
              rel="noreferrer"
              className="pill-btn pill-navy"
              style={{ marginTop: 6 }}
            >
              윈터스쿨 사전예약
            </a>
            <AdminControls
              adminMode={adminMode}
              setAdminMode={setAdminMode}
              variant="drawer"
            />
          </div>
        )}
      </header>

      <main>
        {/* 1. 홈 */}
        {page === 'home' && (
          <div>
            <div className="container bento-wrap">
              <div className="bento-grid">
                <div
                  className="hero-main hero-3d-bg"
                  style={{
                    backgroundImage:
                      "linear-gradient(95deg, rgba(7, 25, 59, 0.92) 0%, rgba(11, 36, 84, 0.56) 45%, rgba(11, 36, 84, 0.06) 100%), url('./images/3d-hero-space.jpg')",
                  }}
                >
                  <div>
                    <div className="hero-subcopy">
                      2027.01.02(토) 순천 신대지구 GRAND OPEN
                    </div>
                    <h1>
                      혼자서는 무너지는 공부,
                      <br />
                      스팅의 관리로 완성합니다.
                    </h1>
                    <a
                      href={SITE_LINKS.form}
                      target="_blank"
                      rel="noreferrer"
                      className="pill-btn pill-white"
                    >
                      윈터스쿨 사전 예약하기 <ArrowRight size={16} />
                    </a>
                  </div>

                  <div className="hero-main-bottom">
                    <div style={{ fontSize: '0.86rem', color: '#E2E8F0' }}>
                      실전형 1~9교시 교시제 · 핸드폰 의무 수거 · 과목별 전담 멘토
                    </div>
                    <div className="hero-emblem-box">
                      <img src="./sting-logo.png" alt="STING 엠블럼" />
                      <div>
                        <strong>STING 순천신대점</strong>
                        <span>2027 윈터스쿨 15% OFF</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bento-right">
                  <button
                    className="bento-card-top"
                    onClick={() => goPage('program')}
                  >
                    <div style={{ position: 'relative', zIndex: 2 }}>
                      <span className="bento-badge">15% 얼리버드 할인</span>
                      <h3>
                        2027 윈터스쿨
                        <br />
                        A·B관리 선착순 모집
                      </h3>
                    </div>
                    <span className="bento-more" style={{ position: 'relative', zIndex: 2 }}>
                      프로그램 자세히 보기 +
                    </span>
                    <img
                      className="bento-mini-3d"
                      src="./images/3d-winterschool-badge.jpg"
                      alt="2027 윈터스쿨 모집 3D"
                    />
                  </button>

                  <button
                    className="bento-card-bottom"
                    onClick={() => goPage('program')}
                  >
                    <div>
                      <h3>실전형 1~9교시 시간표 &gt;</h3>
                      <p>09:00 ~ 23:10 집중 루틴과 교시제 수칙 확인</p>
                    </div>
                    <span
                      style={{
                        fontSize: '0.8rem',
                        fontWeight: 700,
                        color: 'var(--royal)',
                        marginTop: 10,
                      }}
                    >
                      시간표 바로가기 →
                    </span>
                  </button>
                </div>
              </div>

              <div className="announce-pill">
                <span>
                  [공지] 1:1 입시상담 진행 중 · {SITE_LINKS.address} (문의{' '}
                  {SITE_LINKS.phone})
                </span>
                <button
                  className="pill-btn pill-navy"
                  style={{ padding: '7px 16px', fontSize: '0.82rem' }}
                  onClick={() => goPage('consult')}
                >
                  상담 게시판 →
                </button>
              </div>
            </div>

            {/* 섹션 1: 2열 내부 분할 카드 */}
            <section className="sec-block">
              <div className="container">
                <div className="sec-header-row">
                  <div>
                    <span className="sec-label">WINTER SCHOOL PROGRAM</span>
                    <h2>
                      학생 성향에 맞춘
                      <br />
                      2트랙 관리 프로그램
                    </h2>
                  </div>
                  <button
                    className="pill-btn pill-accent"
                    onClick={() => goPage('program')}
                  >
                    자세히 보기 &gt;
                  </button>
                </div>

                <div className="split-cards">
                  <div className="split-card">
                    <div className="split-visual v-blue">
                      <span className="bento-badge">A관리</span>
                      <img
                        className="split-3d-thumb"
                        src="./images/3d-track-a-self.jpg"
                        alt="A관리 3D 일러스트"
                      />
                      <div>
                        <div style={{ fontSize: '0.82rem', opacity: 0.9 }}>
                          자기주도 + 멘토링
                        </div>
                        <div className="price-orig-row">
                          <span className="price-orig">1,320,000원</span>
                          <span className="price-off-badge">15% OFF</span>
                        </div>
                        <div className="price-big">1,122,000원</div>
                        <div style={{ fontSize: '0.75rem', opacity: 0.85, marginTop: 2 }}>
                          사전 예약 15% 할인가
                        </div>
                      </div>
                    </div>
                    <div className="split-info">
                      <div>
                        <h3>A관리 프로그램</h3>
                        <ul>
                          <li>• 4대 기본관리(교시제, 출결, 폰, 졸음)</li>
                          <li>• 필요 시 과목별 계획 및 입시컨설팅</li>
                        </ul>
                      </div>
                      <button
                        className="pill-btn pill-soft"
                        style={{ width: 'fit-content', padding: '8px 16px', fontSize: '0.82rem' }}
                        onClick={() => goPage('program')}
                      >
                        자세히 보기 &gt;
                      </button>
                    </div>
                  </div>

                  <div className="split-card">
                    <div className="split-visual v-navy">
                      <span className="bento-badge">B관리 · 추천</span>
                      <img
                        className="split-3d-thumb"
                        src="./images/3d-planner-coaching.jpg"
                        alt="B관리 3D 일러스트"
                      />
                      <div>
                        <div style={{ fontSize: '0.82rem', opacity: 0.9 }}>
                          최적의 환경 + 밀착 점검
                        </div>
                        <div className="price-orig-row">
                          <span className="price-orig">1,470,000원</span>
                          <span className="price-off-badge">15% OFF</span>
                        </div>
                        <div className="price-big">1,249,500원</div>
                        <div style={{ fontSize: '0.75rem', opacity: 0.85, marginTop: 2 }}>
                          사전 예약 15% 할인가
                        </div>
                      </div>
                    </div>
                    <div className="split-info">
                      <div>
                        <h3>B관리 프로그램</h3>
                        <ul>
                          <li>• 4대 기본관리(교시제, 출결, 폰, 졸음)</li>
                          <li>
                            • <strong>과목별(국,영,수,사,과) 학습관리</strong>
                          </li>
                          <li>• 스팅 영단어 기출어휘 테스트</li>
                          <li>• 입시컨설팅</li>
                        </ul>
                      </div>
                      <button
                        className="pill-btn pill-navy"
                        style={{ width: 'fit-content', padding: '8px 16px', fontSize: '0.82rem' }}
                        onClick={() => goPage('program')}
                      >
                        자세히 보기 &gt;
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 섹션 2: 좌측 3단 탭 x 우측 쇼케이스 */}
            <section className="sec-block" style={{ paddingTop: 16 }}>
              <div className="container">
                <div className="sec-header-row">
                  <div>
                    <span className="sec-label">MANAGEMENT SYSTEM</span>
                    <h2>
                      성적을 바꾸는
                      <br />
                      스팅만의 핵심 관리 포인트
                    </h2>
                  </div>
                  <button
                    className="pill-btn pill-accent"
                    onClick={() => goPage('about')}
                  >
                    스팅 소개 보기 &gt;
                  </button>
                </div>

                <div className="tab-showcase">
                  <div className="tab-stack">
                    {HOME_TABS.map((t, idx) => (
                      <button
                        key={t.shortTitle}
                        className={`feature-tab ${activeTab === idx ? 'active' : ''}`}
                        onClick={() => setActiveTab(idx)}
                      >
                        <span className="num">{idx + 1}</span>
                        <div>
                          <strong>{t.shortTitle}</strong>
                          <span>{t.shortSub}</span>
                        </div>
                      </button>
                    ))}
                  </div>

                  <div className="showcase-panel showcase-panel-3d">
                    <div>
                      <span className="sec-label">POINT 0{activeTab + 1}</span>
                      <h3>{tabData.title}</h3>
                      <p>{tabData.desc}</p>
                      <div className="caption-pills-left">
                        {tabData.pills.map((pill) => (
                          <span key={pill} className="caption-pill">
                            {pill}
                          </span>
                        ))}
                      </div>
                    </div>
                    <img
                      className="showcase-photo"
                      src={tabData.img}
                      alt={tabData.title}
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* 섹션 2.5: 스팅 학습 공간 3D 시스템 갤러리 */}
            <section className="sec-block" style={{ paddingTop: 16 }}>
              <div className="container">
                <div className="sec-header-row">
                  <div>
                    <span className="sec-label">STING SPACE SYSTEM</span>
                    <h2>
                      오직 몰입을 위한
                      <br />
                      스팅 학습 공간 시스템
                    </h2>
                  </div>
                  <button
                    className="pill-btn pill-soft"
                    onClick={() => goPage('facility')}
                  >
                    시설·오시는 길 &gt;
                  </button>
                </div>

                <div className="gallery-grid">
                  {SPACE_CARDS.map((card) => (
                    <div key={card.title} className="gallery-card">
                      <img src={card.img} alt={card.title} />
                      <div className="gallery-card-body">
                        <strong>{card.title}</strong>
                        <span>{card.desc}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 섹션 3: 지그재그 4열 카드 */}
            <section className="sec-block" style={{ paddingTop: 16 }}>
              <div className="container">
                <div className="sec-header-row">
                  <div>
                    <span className="sec-label">QUICK MENU</span>
                    <h2>방문 전 꼭 확인하세요</h2>
                  </div>
                  <button
                    className="pill-btn pill-soft"
                    onClick={() => goPage('free')}
                  >
                    자유게시판 &gt;
                  </button>
                </div>

                <div className="stagger-grid">
                  <button
                    className="stagger-card"
                    onClick={() => goPage('facility')}
                  >
                    <div>
                      <span className="stagger-tag">공간 설계</span>
                      <h3>이중문 방음 특화 학습실</h3>
                      <p>외부 소음과 생활 소음을 차단한 쾌적한 몰입 환경을 확인하세요.</p>
                    </div>
                    <div className="circle-arrow">
                      <ArrowRight size={16} />
                    </div>
                  </button>

                  <button
                    className="stagger-card"
                    onClick={() => goPage('about')}
                  >
                    <div>
                      <span className="stagger-tag">대표관리자</span>
                      <h3>김경민 입시연구소</h3>
                      <p>진로진학상담사 1급 · 순천 조례동 '내공' 운영 노하우를 담았습니다.</p>
                    </div>
                    <div className="circle-arrow">
                      <ArrowRight size={16} />
                    </div>
                  </button>

                  <button
                    className="stagger-card"
                    onClick={() => goPage('consult')}
                  >
                    <div>
                      <span className="stagger-tag">1:1 문의</span>
                      <h3>비밀글 상담 게시판</h3>
                      <p>윈터스쿨, 정규반, 입시상담 일정을 편하게 문의하세요.</p>
                    </div>
                    <div className="circle-arrow">
                      <ArrowRight size={16} />
                    </div>
                  </button>

                  <button
                    className="stagger-card"
                    onClick={() => goPage('free')}
                  >
                    <div>
                      <span className="stagger-tag">커뮤니티</span>
                      <h3>공지 · 자유게시판</h3>
                      <p>오픈 소식과 학습 관련 질문·소통을 자유롭게 나누는 공간입니다.</p>
                    </div>
                    <div className="circle-arrow">
                      <ArrowRight size={16} />
                    </div>
                  </button>
                </div>
              </div>
            </section>

            {/* 섹션 4: 하단 전환 CTA */}
            <section className="center-cta">
              <span className="sec-label">2027 WINTER SCHOOL</span>
              <h2>
                지금 사전 예약하고
                <br />
                15% 할인과 좌석 우선 선택 혜택을 받으세요
              </h2>
              <p>1:1 입시상담을 통해 맞춤형 학습·입시 안내와 내부 공간 투어를 받아보실 수 있습니다.</p>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                  flexWrap: 'wrap',
                  gap: 12,
                }}
              >
                <a
                  href={SITE_LINKS.form}
                  target="_blank"
                  rel="noreferrer"
                  className="pill-btn pill-accent"
                >
                  윈터스쿨 사전 예약
                </a>
                <a
                  href={SITE_LINKS.kakao}
                  target="_blank"
                  rel="noreferrer"
                  className="pill-btn pill-navy"
                >
                  카카오톡 오픈채팅
                </a>
              </div>
            </section>
          </div>
        )}

        {/* 2. 스팅 소개 */}
        {page === 'about' && (
          <div>
            <div className="page-banner">
              <div className="container">
                <span className="sec-label">ABOUT STING</span>
                <h1>스팅 소개 · 4대 관리 시스템</h1>
                <p>의지에만 기대지 않고, 공부할 수밖에 없는 환경과 루틴을 만듭니다.</p>
              </div>
            </div>
            <section className="sec-block">
              <div className="container">
                <div className="grid-4" style={{ marginBottom: 28 }}>
                  <div className="card">
                    <h3>실전형 교시제</h3>
                    <p>정해진 시간표에 따라 착석·학습·휴식을 반복하며 집중력을 기릅니다.</p>
                  </div>
                  <div className="card">
                    <h3>철저한 출결 관리</h3>
                    <p>지각·조퇴·외출을 엄격히 관리하고 교시 중 입·퇴실을 통제합니다.</p>
                  </div>
                  <div className="card">
                    <h3>핸드폰 의무 수거</h3>
                    <p>등원 시 스마트폰을 의무 반납하여 학습 방해 요소를 원천 차단합니다.</p>
                  </div>
                  <div className="card">
                    <h3>실시간 졸음 관리</h3>
                    <p>상주 관리자가 학습 태도와 졸음을 세심하게 체크해 순공 시간을 높입니다.</p>
                  </div>
                </div>

                <div
                  className="card white-card"
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 20,
                  }}
                >
                  <div style={{ flex: 1, minWidth: 240 }}>
                    <span className="sec-label">DIRECTOR · 김경민 입시연구소</span>
                    <h3 style={{ fontSize: '1.28rem', marginBottom: 8 }}>
                      김경민 대표관리자
                    </h3>
                    <p
                      style={{
                        color: 'var(--text)',
                        fontWeight: 600,
                        marginBottom: 10,
                      }}
                    >
                      중앙대학교 영어영문학과 졸업 · 진로진학상담사 1급 · 『웃겨토익』 저자
                    </p>
                    <ul
                      style={{
                        listStyle: 'none',
                        padding: 0,
                        margin: 0,
                        display: 'grid',
                        gap: 6,
                        color: 'var(--muted)',
                        fontSize: '0.94rem',
                        lineHeight: 1.55,
                      }}
                    >
                      <li>• 전) 배곧 위더스 영어학원 원장</li>
                      <li>• 전) 부평 리즈탑 어학원 원장</li>
                      <li>• 목동 길벗학원·서울 대일학원·민병철어학원 강사 역임</li>
                      <li>• 내공 관리형 스터디카페 순천점 관리자</li>
                    </ul>
                  </div>
                  <a
                    href={SITE_LINKS.blog}
                    target="_blank"
                    rel="noreferrer"
                    className="pill-btn pill-navy"
                  >
                    네이버 블로그 보기
                  </a>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* 3. 프로그램 · 시간표 */}
        {page === 'program' && (
          <div>
            <div className="page-banner">
              <div className="container">
                <span className="sec-label">PROGRAM &amp; TIMETABLE</span>
                <h1>프로그램 · 요금 · 주중 시간표</h1>
                <p>
                  2027 윈터스쿨(2027.01.02 ~ 03.01) 2트랙 프로그램과 1~9교시 시간표입니다.
                </p>
              </div>
            </div>

            <section className="sec-block">
              <div className="container">
                <div className="split-cards" style={{ marginBottom: 44 }}>
                  <div className="split-card">
                    <div className="split-visual v-blue">
                      <span className="bento-badge">A관리</span>
                      <img
                        className="split-3d-thumb"
                        src="./images/3d-track-a-self.jpg"
                        alt="A관리 3D 일러스트"
                      />
                      <div>
                        <div style={{ fontSize: '0.82rem', opacity: 0.9 }}>자기주도 + 멘토링</div>
                        <div className="price-orig-row">
                          <span className="price-orig">1,320,000원</span>
                          <span className="price-off-badge">15% OFF</span>
                        </div>
                        <div className="price-big">1,122,000원</div>
                        <div style={{ fontSize: '0.75rem', opacity: 0.85, marginTop: 2 }}>
                          사전 예약 15% 할인가
                        </div>
                      </div>
                    </div>
                    <div className="split-info">
                      <div>
                        <h3>A관리 프로그램</h3>
                        <ul>
                          <li>• 4대 기본관리(교시제, 출결, 폰, 졸음)</li>
                          <li>• 필요 시 과목별 계획 및 입시컨설팅</li>
                        </ul>
                      </div>
                      <a
                        href={SITE_LINKS.form}
                        target="_blank"
                        rel="noreferrer"
                        className="pill-btn pill-accent"
                      >
                        사전 예약하기
                      </a>
                    </div>
                  </div>

                  <div className="split-card">
                    <div className="split-visual v-navy">
                      <span className="bento-badge">B관리 · 추천</span>
                      <img
                        className="split-3d-thumb"
                        src="./images/3d-planner-coaching.jpg"
                        alt="B관리 3D 일러스트"
                      />
                      <div>
                        <div style={{ fontSize: '0.82rem', opacity: 0.9 }}>최적의 환경 + 밀착 점검</div>
                        <div className="price-orig-row">
                          <span className="price-orig">1,470,000원</span>
                          <span className="price-off-badge">15% OFF</span>
                        </div>
                        <div className="price-big">1,249,500원</div>
                        <div style={{ fontSize: '0.75rem', opacity: 0.85, marginTop: 2 }}>
                          사전 예약 15% 할인가
                        </div>
                      </div>
                    </div>
                    <div className="split-info">
                      <div>
                        <h3>B관리 프로그램</h3>
                        <ul>
                          <li>• 4대 기본관리(교시제, 출결, 폰, 졸음)</li>
                          <li>
                            • <strong>과목별(국,영,수,사,과) 학습관리</strong>
                          </li>
                          <li>• 스팅 영단어 기출어휘 테스트</li>
                          <li>• 입시컨설팅</li>
                        </ul>
                      </div>
                      <a
                        href={SITE_LINKS.form}
                        target="_blank"
                        rel="noreferrer"
                        className="pill-btn pill-navy"
                      >
                        사전 예약하기
                      </a>
                    </div>
                  </div>
                </div>

                <h2
                  style={{
                    color: 'var(--navy)',
                    fontSize: '1.4rem',
                    fontWeight: 800,
                    marginBottom: 14,
                  }}
                >
                  주중 학습 시간표 (1~9교시)
                </h2>
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>구분</th>
                        <th>시간</th>
                        <th>소요 시간</th>
                        <th>비고</th>
                      </tr>
                    </thead>
                    <tbody>
                      {TIMETABLE.map((row) => (
                        <tr key={row.period} className={row.meal ? 'meal' : ''}>
                          <td>
                            <strong>{row.period}</strong>
                          </td>
                          <td>{row.time}</td>
                          <td>{row.duration}</td>
                          <td>{row.note}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="rules-box">
                  <strong>교시제 운영 수칙 (MUST FOLLOW)</strong>
                  <ul>
                    <li>
                      <strong>교시 중 이동 금지</strong>: 화장실, 정수기, 사물함 등은 쉬는 시간 및 식사 시간에만 이용합니다.
                    </li>
                    <li>
                      <strong>입·퇴실 엄격 통제</strong>: 지각·외출 복귀 시 교시 중 입실 불가하며, 다음 교시 시작 전 입실합니다.
                    </li>
                    <li>
                      <strong>정시 착석 및 면학 분위기</strong>: 예비종 착석 완료, 학습 공간 내 소음 및 대화를 금지합니다.
                    </li>
                  </ul>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* 4. 시설 · 오시는 길 */}
        {page === 'facility' && (
          <div>
            <div className="page-banner">
              <div className="container">
                <span className="sec-label">SPACE &amp; LOCATION</span>
                <h1>시설 안내 · 오시는 길</h1>
                <p>외부 소음과 생활 소음을 차단한 방음 특화 학습 공간입니다.</p>
              </div>
            </div>

            <section className="sec-block">
              <div className="container">
                <div className="grid-4" style={{ marginBottom: 24 }}>
                  <div className="card">
                    <h3>이중문 완충 공간</h3>
                    <p>학습실 진입 복도와 출입문을 이중문으로 설계해 외부 소음을 차단합니다.</p>
                  </div>
                  <div className="card">
                    <h3>창문·바닥 방음</h3>
                    <p>실외기 소음 차단 창문 벽체와 저소음 바닥재를 시공했습니다.</p>
                  </div>
                  <div className="card">
                    <h3>냉난방 &amp; CCTV</h3>
                    <p>시스템 냉난방기와 안전한 학습 관리를 위한 CCTV를 완비했습니다.</p>
                  </div>
                  <div className="card">
                    <h3>맞춤형 좌석 선택</h3>
                    <p>학생 성향과 선호도에 맞춰 좌석 유형을 선택할 수 있습니다.</p>
                  </div>
                </div>

                <div className="gallery-grid" style={{ marginBottom: 32 }}>
                  {SPACE_CARDS.map((card) => (
                    <div key={card.title} className="gallery-card">
                      <img src={card.img} alt={card.title} />
                      <div className="gallery-card-body">
                        <strong>{card.title}</strong>
                        <span>{card.desc}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="grid-2">
                  <div className="card white-card">
                    <h3>순천 신대지구 스팅 관리형 독서실 카페</h3>
                    <p
                      style={{
                        margin: '10px 0 12px',
                        fontWeight: 700,
                        color: 'var(--text)',
                      }}
                    >
                      {SITE_LINKS.address}
                    </p>
                    <p style={{ marginBottom: 18 }}>
                      네이버 지도에서 <strong>'스팅관리형스터디카페'</strong>를 검색해 주세요.
                    </p>
                    <a
                      href={SITE_LINKS.naverMap}
                      target="_blank"
                      rel="noreferrer"
                      className="pill-btn pill-navy"
                    >
                      <MapPin size={16} /> 네이버 지도 보기
                    </a>
                  </div>

                  <div className="card white-card">
                    <h3>빠른 상담 채널</h3>
                    <div style={{ display: 'grid', gap: 10, marginTop: 12 }}>
                      <a
                        href={SITE_LINKS.phoneHref}
                        className="pill-btn pill-soft"
                        style={{ justifyContent: 'flex-start' }}
                      >
                        <Phone size={15} /> 전화 상담: {SITE_LINKS.phone}
                      </a>
                      <a
                        href={SITE_LINKS.kakao}
                        target="_blank"
                        rel="noreferrer"
                        className="pill-btn pill-soft"
                        style={{ justifyContent: 'flex-start' }}
                      >
                        카카오톡 오픈채팅 (신대지구)
                      </a>
                      <a
                        href={SITE_LINKS.talk}
                        target="_blank"
                        rel="noreferrer"
                        className="pill-btn pill-soft"
                        style={{ justifyContent: 'flex-start' }}
                      >
                        네이버 톡톡 문의하기
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* 5. 상담 게시판 */}
        {page === 'consult' && (
          <div>
            <div className="page-banner">
              <div className="container">
                <span className="sec-label">1:1 CONSULTATION</span>
                <h1>상담 게시판</h1>
                <p>
                  윈터스쿨, 정규반, 입시상담 등 궁금한 점을 남겨주세요. 비밀글 설정이 가능합니다.
                </p>
              </div>
            </div>
            <section className="sec-block">
              <div className="container">
                <ConsultBoard adminMode={adminMode} />
              </div>
            </section>
          </div>
        )}

        {/* 6. 자유게시판 */}
        {page === 'free' && (
          <div>
            <div className="page-banner">
              <div className="container">
                <span className="sec-label">COMMUNITY</span>
                <h1>자유게시판</h1>
                <p>스팅 관리형 독서실의 공지사항과 학생·학부모님들의 소통 공간입니다.</p>
              </div>
            </div>
            <section className="sec-block">
              <div className="container">
                <FreeBoard adminMode={adminMode} />
              </div>
            </section>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="site-footer">
        <div className="footer-inner">
          <div>
            <strong style={{ color: 'var(--navy)', fontSize: '0.98rem' }}>
              스팅 관리형 독서실 카페 (순천신대점)
            </strong>
            <div className="footer-tel">{SITE_LINKS.phone}</div>
            <div>{SITE_LINKS.address} · 김경민 입시연구소</div>
          </div>
          <div>
            <div style={{ marginBottom: 6, display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              <a
                href={SITE_LINKS.blog}
                target="_blank"
                rel="noreferrer"
                style={{ color: 'var(--navy)', fontWeight: 700, textDecoration: 'none' }}
              >
                네이버 블로그
              </a>
              <a
                href={SITE_LINKS.kakao}
                target="_blank"
                rel="noreferrer"
                style={{ color: 'var(--navy)', fontWeight: 700, textDecoration: 'none' }}
              >
                카카오톡 오픈채팅
              </a>
            </div>
            <div>© 2027 STING STUDY CAFE. All rights reserved.</div>
          </div>
        </div>
      </footer>

      {/* Floating Bottom Pill Bar */}
      <div className="floating-pill">
        <span>2027 윈터스쿨 사전 예약 15% 할인 + 좌석 우선 선택</span>
        <a
          href={SITE_LINKS.form}
          target="_blank"
          rel="noreferrer"
          className="floating-cta"
        >
          사전 예약 →
        </a>
      </div>
    </div>
  );
}
