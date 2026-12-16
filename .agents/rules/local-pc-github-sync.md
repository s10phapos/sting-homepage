---
description: 로컬 PC에서 접속하거나 새 대화를 시작할 때 원격에서 수정된 GitHub 최신 코드(stingcafe / sting-homepage)를 자동으로 동기화한다
---

# 로컬 PC GitHub 자동 동기화 규칙

1. 사용자가 로컬 PC에서 이 워크스페이스를 열거나 작업을 시작할 때, 먼저 `git fetch origin`으로 원격 GitHub(`main`)에 새 커밋이 있는지 확인한다.
2. 원격에 새 커밋이 있으면 `git status --short` 확인 후 안전하게 `git pull --rebase origin main`으로 최신화하고, `package.json` 변경이 있으면 `npm install`을 실행한다.
3. 홈페이지 수정 후 배포 시에는 Vercel 연결 저장소(`s10phapos/stingcafe`)에 푸시하여 `https://stingcafe.vercel.app`에 자동 반영한다.
