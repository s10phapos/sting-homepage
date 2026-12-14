# STING 관리형 독서실 카페 통합 플랫폼 (홈페이지 + 관리자 앱 + 학생·학부모 플래너)

> **순천 신대지구 · 스팅(STudy trainING) 관리형 독서실 카페**의 공식 홈페이지와 원장님·매니저·학생·학부모용 통합 관리 시스템을 하나로 연결한 프로젝트 안내서입니다.

---

## 1. 전체 서비스 구성 및 접속 주소

| 서비스 | 접속 주소 | 주요 대상 | 호스팅 / DB |
| :--- | :--- | :--- | :--- |
| **공식 홈페이지** | `https://stingcafe.vercel.app` *(백업: `https://s10phapos.github.io/sting-homepage/`)* | 신규 학생 · 학부모 | Vercel (무료) · Supabase (무료) |
| **원장·매니저 원격 관리자 앱** | `https://sting-study-cafe.web.app/admin.html` | 원장님 · 매니저 (모바일/태블릿/PC) | Firebase Hosting · Firebase RTDB + Supabase |
| **학생·학부모 모바일 플래너** | `https://sting-study-cafe.web.app/` | 재원생 · 학부모 | Firebase Hosting · Firebase RTDB |
| **로컬 PC 관리자 프로그램** | `STING_스터디카페_v4.exe` (`server.py` + `index.html`) | 카페 카운터 PC | 로컬 SQLite + Firebase + Supabase |

- **GitHub 저장소**
  - 홈페이지 (Vercel 자동 배포): `https://github.com/s10phapos/stingcafe` *(미러: `s10phapos/sting-homepage`)*
  - 관리자 앱 & 플래너 (Firebase 자동 배포): `https://github.com/s10phapos/sting-study-cafe`

---

## 2. 공식 홈페이지 기능 (`stingcafe.vercel.app`)

GDWEB 선정작 기반의 2단 헤더 · 7:3 비대칭 벤토 히어로 · 반응형(PC / 태블릿 / 모바일) 6페이지 구조로 제작되었습니다.

### 페이지 구성 (6개 독립 페이지)
1. **홈**: 2027.01.02 오픈 & 윈터스쿨 15% 할인 벤토 배너, 공지 필 바, A·B관리 비교, 3단 인터랙티브 관리 포인트, 빠른 메뉴 카드, 하단 플로팅 예약 바
2. **스팅 소개**: 4대 기본 관리(교시제 · 출결 · 핸드폰 의무 수거 · 실시간 졸음 관리), SPECIAL CARE(과목별 전담 멘토 · 1:1 입시 컨설팅 · 자체 기출 영단어장 & AI 영어 자료), 김경민 입시연구소 대표관리자 소개
3. **프로그램 · 시간표**: A관리(`1,122,000원`) vs B관리(`1,249,500원`) 비교, 주중 1~9교시(`09:00 ~ 23:10`) 시간표 및 교시제 운영 수칙
4. **시설 · 오시는 길**: 이중문 방음 설계, 창문·바닥 방음, 냉난방·CCTV, 완공 사진 갤러리 영역, 순천시 해룡면 신대2길 13 3층 네이버 지도 및 전화(`010-2729-4827`)·카카오톡 오픈채팅·네이버 톡톡·사전예약 구글 폼 연결
5. **상담 게시판 (1:1 문의)**
   - 상담 유형 필터(`윈터스쿨`, `정규반`, `현장 대면 상담`, `기타`), 비밀글 비밀번호 설정
   - 작성자 비밀번호 확인 후 **글 수정 · 삭제**, 관리자 로그인 시 비밀번호 없이 **비밀글 열람 · 답변 작성/수정/삭제 · 글 수정/삭제**
6. **자유게시판**
   - 공지사항 상단 고정, 방문자 댓글 작성, 작성자 비밀번호 기반 **글 수정 · 삭제**
   - 관리자 로그인 시 **공지 고정 · 공식 관리자 답변 작성/수정/삭제 · 부적절한 댓글 삭제**

### 보안 및 운영 설정
- **관리자 로그인**: 기본 비밀번호 `sting2026` (로그인 후 **`비번 변경`** 버튼으로 실시간 DB 변경 가능, 상담·자유게시판 로그인 상태 공유)
- **검색엔진 노출 차단 (오픈 준비 중)**: `index.html`의 `noindex, nofollow` 태그 및 `public/robots.txt` (`Disallow: /`) 적용 → 정식 오픈 시 해제 가능
- **반응형 최적화**: 한글 단어 깨짐 방지(`word-break: keep-all`), 태블릿(`1024px` 이하) 드로어 메뉴, 모바일(`640px` 이하) 카드형 게시판 및 가로 스크롤 필터

---

## 3. 관리자 앱 & 학생·학부모 플래너 (`sting-study-cafe`)

### 원장님·매니저 통합 관리자 앱 (`admin.html`, `index.html`, `server.py`)
- **권한 자동 분리 로그인**: 단일 로그인 화면에서 계정에 따라 원장 / 매니저 권한 자동 분기
- **통합 대시보드 · 학습 플래너 · 학생/시간표 관리**:
  - 재원생 등록·수정(성별·학교/학년 분리), 좌석 중복 검사, 고정 시간표, 상·벌점, 등원·퇴원 누적 이력 및 회원 보관함(재등록/완전 삭제)
  - 일일·주간·월간·기간별 학습 리포트 및 요약 카드
  - 엑셀(`.xlsx`) 체크박스 선택 다운로드 및 구글 시트(`google_apps_script.js`) 연동
- **학부모 공지사항 관리**: 전체/개별 학생 지정 공지 작성·고정·수정·삭제
- **홈페이지 게시판 실시간 알림 & 통합 관리 (`js/components/homepageBoard.js`)**
  - `stingcafe.vercel.app`의 Supabase DB(`consult_posts`, `free_posts`)를 **15초 간격 자동 감시**
  - 미답변 새 글이 등록되면 **상단 `💬 홈페이지 문의` 빨간 깜빡임 배지 + 하단 빨간 알림 배너 + 차임벨 알림음 + 브라우저 탭 제목 `(N) 새 문의`** 표시
  - 관리자 앱 안에서 비밀글 열람 및 **답변 저장 시 알림과 배지가 자동 해제**
  - 홈페이지 공지사항 바로 작성, 글/댓글 삭제 지원

### 학생·학부모 통합 모바일 웹앱 (`student.html` → `public/index.html`)
- **3가지 테마 스타일 원클릭 전환**: 에어리 파스텔(기본) / 크림 파스텔 / 모던 소프트 (`js/themeManager.js`)
- **학생 플래너**: 계획 입력 (실제 공부 시간은 원장·매니저 입력값 자동 보존)
- **수능 영단어 1,500선 퀴즈**: 학년별 어휘 학습 및 이용 로그 자동 기록
- **학부모 리포트 & 공지 팝업**: 일일·주간·월간·기간별 리포트 및 원장님 공지 확인

---

## 4. 실시간 연동 구조 요약

```text
[방문자 (홈페이지: stingcafe.vercel.app)]
   │  상담글(비밀글) / 자유게시판 글 작성
   ▼
[Supabase 무료 DB]  (consult_posts / free_posts / admin_settings)
   │  15초 실시간 감시 · REST API 동기화
   ▼
[관리자 앱 (sting-study-cafe.web.app/admin.html & PC .exe)]
   ├─ 미답변 글 감지 → 빨간 배지 · 하단 알림 배너 · 알림음 울림
   └─ 관리자 답변 저장 → 홈페이지 즉시 반영 + 알림 자동 해제
```

---

## 5. 배포 및 유지보수 안내

- **홈페이지 수정 배포**: `s10phapos/stingcafe` `main` 브랜치에 푸시 → **Vercel 자동 빌드 및 배포** (`https://stingcafe.vercel.app`)
- **관리자 앱·플래너 수정 배포**: `s10phapos/sting-study-cafe` `main` 브랜치에 푸시 → **GitHub Actions → Firebase Hosting 자동 배포** (`https://sting-study-cafe.web.app`)
- **Supabase 테이블 스키마**: `sting-homepage/supabase/schema.sql` 참고
  - 테이블: `consult_posts`, `free_posts` (`password` 컬럼 포함), `admin_settings`
- **로컬 PC 관리자 실행**: 압축 해제 후 `STING_스터디카페_v4.exe` 실행 (같은 폴더 내 `firebase_config.json`, `branches.json` 유지 필요)
