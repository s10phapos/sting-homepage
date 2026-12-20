# 🗺️ STING 프로젝트 ROADMAP (인수인계용)

> 작성일: 2026-12-18 · 목적: 다른 계정/새 대화에서 작업을 그대로 이어가기 위한 전체 정리본
> 새 계정에서 시작할 때 이 파일을 먼저 Antigravity에 읽히고 "ROADMAP.md 기준으로 이어서 작업해줘"라고 요청하면 됩니다.

---

## 0. 프로젝트 개요

| 항목 | 내용 |
|---|---|
| 사업 | **스팅(STING) 관리형 독서실 카페 · 순천신대점** |
| 오픈 | 2027.01.02 |
| 좌석 | 83석 (남학생실 / 여학생실, CAD 도면 기반 좌석표) |
| 구성 | ① 홈페이지 ② 학습플래너 + 관리자앱(웹) ③ PC 서버/키오스크(파이썬) |
| 운영자 | 원장 (김경민 입시연구소 – 네이버 블로그 연동) |

---

## 1. 저장소 · 배포 주소

| 구분 | GitHub 저장소 | 배포 주소 | 배포 방식 |
|---|---|---|---|
| 학습플래너 / 관리자앱 | `s10phapos/sting-study-cafe` (main) | https://sting-study-cafe.web.app (관리자: `/admin.html`, 학생/학부모: `/student.html`, 키오스크: `/kiosk.html`) | main push → GitHub Actions `.github/workflows/firebase-hosting-merge.yml` → Firebase Hosting 자동배포 (secret: `FIREBASE_SERVICE_ACCOUNT_STING_STUDY_CAFE`) |
| 홈페이지 (GitHub Pages) | `s10phapos/sting-homepage` (main) | GitHub Pages | main push |
| 홈페이지 (Vercel, 실서비스) | `s10phapos/stingcafe` (main) | https://stingcafe.vercel.app | main push → Vercel 자동배포 |

### 작업 규칙 (중요)
- `sting-study-cafe`: 루트 파일 수정 시 **`public/` 폴더에도 동일 파일 복사** (Firebase는 `public/`만 배포).
- JS/CSS 수정 시 `admin.html`, `index.html`의 `?v=` 캐시버스팅 버전 올리기.
  - 현재: `db.js?v=20261217_note1`, `app.js?v=20261217_note1`, `seatMap.js?v=20261217_title1`, `sheets.js?v=20261216_1`
- 커밋 전 `node --check <파일>`로 문법 확인, 푸시 전 `git pull --rebase`.
- 홈페이지 → stingcafe 반영: 로컬 `sting-homepage`에 remote `stingcafe` 추가 후
  `git fetch stingcafe && git rebase stingcafe/main` → `git push stingcafe HEAD:main`.
- **.exe 자동 빌드/실행 금지** (`.agents/rules/no-auto-build-or-run.md`).
- **Google Drive 변경(mutate)은 사용자가 명시 요청할 때만**.
- 로컬 PC 접속 시 GitHub 자동 동기화: 스킬 `sting-local-github-sync`, 룰 `.agents/rules/local-pc-github-sync.md`.
- 카페 PC: ClassUp 출결 엑셀 동기화 리마인더 룰 `cafe-classup-sync-reminder.md` (`CLASSUP_SYNC_PLAN.md` 참고).
- 원장님은 **글꼴 확대/넓은 레이아웃 리디자인을 싫어함** → 기존 스타일 유지 (Pretendard·여백 변경 커밋 `71d5069`는 `fd939fa`로 되돌림).
- 회사 PC 방화벽이 `*.vercel.app` 차단 → 푸시 테스트는 휴대폰으로.

---

## 2. 홈페이지 (sting-homepage / stingcafe)

- 스택: Vite + React + TypeScript (`src/`), Supabase(게시판), Vercel Serverless(웹푸시 API).
- 페이지 6개 구성, 검색엔진 `noindex` 설정 (오픈 전).
- 디자인: 3D 에듀테크 일러스트 10종(중복 없음), Oxford Navy 톤, A관리/B관리 배지, 상단 유틸바 "김경민 입시연구소"(네이버 블로그 링크).
- 가격 표기: 정가 취소선 + 15% OFF
  - A관리 1,320,000원 → **1,122,000원** / B관리 1,470,000원 → **1,249,500원**
- 게시판(Supabase): `consult_posts`(상담), `free_posts`(자유), `admin_settings`
  - 관리자 비밀번호: `sting2026`
- 웹푸시 API: `https://stingcafe.vercel.app/api/webpush` (VAPID, 플래너 학부모 푸시에도 사용)

---

## 3. 학습플래너 · 관리자앱 (sting-study-cafe)

### 주요 파일
| 파일 | 역할 |
|---|---|
| `admin.html` / `index.html` | 관리자 화면 (탭 구조) |
| `student.html` | 학생/학부모 화면 (다자녀 전환, 푸시 구독) |
| `js/app.js` | 메인 앱 로직 (탭 전환, 학생목록, 대시보드) |
| `js/db.js` | Firebase RTDB 데이터 계층 |
| `js/sheets.js` | DB & SHEET 엑셀 내보내기 (11종) |
| `js/components/seatMap.js` | 83석 실시간 좌석표 |
| `js/components/aiStaffManager.js` | AI 직원 / 학부모 알림 / 요약본 발송 |
| `js/components/homepageBoard.js` | 홈페이지 게시판 실시간 알림·답변·삭제 |
| `js/components/todaySummary.js`, `reportView.js`, `parentView.js`, `studentModal.js`, `studyTracker.js`, `parentNoticeManager.js`, `charts.js` | 각 기능 컴포넌트 |
| `server.py` | PC용 로컬 서버 (SQLite `study_cafe.db`, 알림 API `/api/notifications/send-summary` 등) |
| `kiosk_ai_engine.py` | AI 스케줄러 (`start_ai_scheduler_thread`, 30초 루프, 09:00 등원알림, `build_daily_summary_text`, `append_parent_alert`, pywebpush) |
| `kiosk-payment/` | 태블릿 키오스크 카드결제·출석·자동문 독립 모듈 (`payment_server.py`, `web/kiosk.html`, `android-bridge/`) |
| `sw.js`, `manifest.json` | PWA / Service Worker (잠금화면 웹푸시) |

### 완료된 기능
- **통합 대시보드 = 실시간 좌석표**: 대시보드 탭에 SeatMapManager 렌더링, 좌석표 탭 제거(`switchAdminTab('seatmap')` → dashboard). 제목 "STING 순천신대점 실시간 좌석표 (날짜)", CAD 배지 제거. 필터 버튼: 전체좌석/남학생실/여학생실.
- **학생 목록(리스트뷰) 7열 가운데 정렬**: 이름 · 학교 · 학년 · 좌석 · 금일 학원/부재 알림 · 금일 특이사항(인라인 입력 → `meta.dailySpecialNotes["sid_date"]`) · 관리(리포트/요약카드/수정). 학교 정렬 추가.
- **DB & SHEET 모달**: 엑셀 내보내기 11종, "11. 좌석표 출결 기록" 추가.
- **키오스크 단순화**: 외부 키오스크 = 버튼 없이 자동 등원/복귀, 내부 키오스크 = "🏠 학습종료" 토글만 (기본 외출, 토글 시 하원 후 자동 초기화). 04:00 리셋.
- **학부모 알림**: 등원/외출/하원 이벤트 발생 시 자동 발송, 학생별 "📱푸시확인" 테스트 버튼, 잠금화면 웹푸시(Service Worker + VAPID).
- **09:00 등원알림**: PC 앱(server.py) 실행 중일 때만 09:00~09:14 1일 1회 자동 / 웹 관리자는 수동 버튼.
- **홈페이지 게시판 알림**: Supabase Realtime 푸시(최근 50건, 60초 절전 폴백), 답변/삭제 관리.
- **학습플래너 타임라인 2단** (카페 교시 / 학원·부재), Algolia DESIGN.md 테마, Gemini 피드백, 다자녀 전환.

---

## 4. 데이터 구조 (DB)

- **Firebase Realtime Database** (프로젝트 `sting-study-cafe`)
  - `branches/{지점}/...` 학생·기록·좌석 데이터
  - `branches/{지점}/meta/notificationSettings` 알림 설정
  - `branches/{지점}/meta/parentAlerts` 학부모 알림 로그
  - `branches/{지점}/meta/dailySpecialNotes` 금일 특이사항
  - `meta.sentSummaries[date][sid] = "HH:MM"` 요약본 발송 기록 (다른 날 발송 시 `"MM/DD HH:MM"`)
  - `meta.scheduledSummaries[date][sid] = { sendDate:'YYYY-MM-DD', time:'HH:MM', status:'SCHEDULED'|'SENT', sentAt }` 요약본 예약 발송
  - `meta.pendingSummaries[date][sid].status` 요약본 검토 대기열
  - `vocabQuizLogs/__webPushSubs/{branch}/{sid}` 웹푸시 구독 정보
- **로컬 SQLite** `study_cafe.db` (PC server.py)
- **Supabase**: 홈페이지 게시판 전용

---

## 5. 진행 중 / 남은 작업 (우선순위)

### ✅ 1) 요약본 예약 발송 기능 (완료 · 2026-12-20)
- `aiStaffManager.js?v=20261220_kbd1`:
  - 상단 요약 배지(`✅ 발송완료 N명` · `⏰ 예약됨 M명` · `⬜ 미발송 K명`) 및 학생별 상태 배지(`예약됨 내일 HH:MM ✕` 취소 버튼 포함).
  - 일괄 예약 바 및 학생별 예약 시간 입력칸을 **빈칸 + 키보드 전용 숫자 입력**으로 변경(시계 피커 제거, `0900`→`09:00` 자동 포맷, `9:00`/`900`/`0900` 지원).
  - 입력한 시각이 이미 지난 경우 자동으로 다음날 해당 시각으로 예약. `지금발송` / 즉시 일괄 발송 버튼 유지.
  - 요약본 제목/첫 줄 날짜 표기를 `📅 YYYY-MM-DD 이름 학생 학습 요약`으로 정리.
  - 웹 관리자(30초 주기) + 매장 PC `kiosk_ai_engine.py` `run_scheduled_summaries_check`(30초 주기) 이중 자동 발송.

### 🟠 2) 플래너 주소 변경 `stingstudy.web.app`
- 원장님이 Firebase 콘솔 → Hosting → "사이트 추가" → `stingstudy` 생성 (+ Authentication 승인된 도메인에 `stingstudy.web.app` 추가) 후 알려주기로 함.
- 이후 작업: `firebase.json` hosting 배열(target) 화, `.firebaserc` targets 설정, 워크플로 `target` 지정 → 두 주소 모두 배포.

### 🟡 3) 자동문 Wi-Fi 릴레이
- 추천: **Shelly 1 Gen3** (무전압 접점, 로컬 HTTP 제어 `http://<IP>/relay/0?turn=on&timer=1`)
- IP 확인: Shelly 앱 / 공유기 관리페이지 DHCP 목록 / 고정 IP 지정 권장. 설치 후 키오스크 설정에 IP 입력.

### 🟡 4) 기타
- VAN 계약 및 결제 단말 APK 연동 (`kiosk-payment/README.md` 참고)
- 09:00 등원알림 클라우드 크론화 (PC 꺼져도 동작하도록 – Vercel Cron 등 검토)
- ClassUp 출결 엑셀 동기화 (`CLASSUP_SYNC_PLAN.md`)

---

## 6. 최근 커밋 (sting-study-cafe)
```
(최신) 예약시간 입력칸 키보드 전용(시계 피커 제거) + 자동 HH:MM 포맷
4d7009b 요약본 예약 발송 + 발송상태 배지(미발송/예약됨/발송완료) + PC 스케줄러
5f7abd5 ROADMAP.md 인수인계 문서 추가
ddcd457 좌석표 CAD 배지 제거, 제목 "STING 순천신대점 실시간 좌석표"
7ec891a 학생목록 7열 + 금일 특이사항 인라인 입력
6dd9de5 좌석표를 대시보드 탭으로 통합, 좌석표 탭 제거
fd939fa (Revert) 글꼴/여백 리디자인 되돌림
347e149 키오스크 단순화 (외부 자동, 내부 학습종료 토글)
fec1056 좌석표 출결 엑셀 → DB & SHEET 11번
778edfc 좌석 필터 버튼명 변경
5e92c4b Vercel API 원격 웹푸시
bfc4515 잠금화면 웹푸시 (SW + VAPID + pywebpush)
5c877d0 83석 CAD 좌석표, 듀얼 키오스크, AI 직원 자동알림, Gemini 피드백
```

## 7. 새 계정에서 시작하는 방법
1. GitHub에서 3개 저장소 접근 권한 확인 (`s10phapos/sting-study-cafe`, `s10phapos/sting-homepage`, `s10phapos/stingcafe`) — 새 계정이면 Collaborator로 초대 필요.
2. Antigravity에서 GitHub / Google Drive 플러그인 연결.
3. 이 ROADMAP.md를 읽히고 "5번 남은 작업 1)부터 이어서 진행"이라고 요청.
4. Firebase 콘솔 접근이 필요하면 새 계정을 Firebase 프로젝트 `sting-study-cafe` 멤버로 추가.
