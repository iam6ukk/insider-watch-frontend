# Insider Watch 프론트엔드 규칙 (AGENTS.md)

이 파일은 팀원 6명과 각자의 AI 코딩 도구가 함께 읽는 규칙이에요. 코드를 쓰기 전에 먼저 읽어요.
저장소: `iam6ukk/insider-watch-frontend` · 스택: React, Vite, Vitest, MSW

## 기준 자료
- 요구사항: 팀 구글 문서 "1. 요구사항 도출" (2일차, 2026-12-31)
- 백엔드 API: `insider-watch-backend`의 `routers/`와 `schemas/`
- 테스트: "INSIDER WATCH 테스트 케이스와 시나리오" PDF

## 담당
| 담당 | 맡는 화면 | 짝이 되는 백엔드 |
|---|---|---|
| FE1 | 로그인, 대시보드, 규칙 관리, 알림, 공통 틀 | BE1, BE3, BE4(대시보드) |
| FE2 | 이상행위 목록·상세, 활동 로그, 사원 정보 | BE4, BE2 |

## 코드 규칙

### 폴더 구조
```
src/
├── main.jsx, App.jsx
├── api/          # 백엔드 호출. 백엔드 routers/ 파일과 1:1 (auth.js ↔ auth.py)
├── hooks/        # useQuery, useMutation 묶음 (useAnomalies.js 등)
├── pages/        # 화면. 테스트 파일은 화면 파일 바로 옆에
├── components/   # 여러 화면에서 같이 쓰는 조각
├── mocks/        # MSW 가짜 응답 (handlers.js, server.js)
└── test/setup.js
```
- 화면(`pages/`)에서 `fetch`나 주소를 직접 쓰지 않아요. 반드시 `api/` → `hooks/`를 거쳐요.
- 백엔드에 API가 새로 생기면 같은 이름의 `api/` 파일에 함수를 추가하고, `mocks/handlers.js`에 가짜 응답도 같이 넣어요.

### 이름
| 대상 | 규칙 | 예시 |
|---|---|---|
| 화면·컴포넌트 파일 | 단어 첫 글자 대문자 + `.jsx` | `AnomalyDetailPage.jsx`, `RiskBadge.jsx` |
| 화면 이름 끝 | `Page` | `RulesPage.jsx` |
| 훅 | `use`로 시작 | `useRules.js` |
| api 파일 | 백엔드 routers 파일 이름과 같게 | `anomalies.js` |
| 테스트 | 원래 파일 이름 + `.test.jsx` | `RulesPage.test.jsx` |
| 변수·함수 | 첫 단어 소문자, 다음 단어 대문자 | `riskScore`, `fetchAnomalies` |

- 서버에서 온 값의 이름(`emp_no`, `occurred_at` 등)은 바꾸지 않고 그대로 써요.

### 화면 상태
조회하는 화면은 세 가지 상태를 꼭 보여 줘요.
- 불러오는 중: 로딩 표시
- 오류: 오류 문구
- 결과 없음: "결과가 없어요" 같은 빈 화면 문구

### 에러 처리
| 백엔드 응답 | 화면에서 할 일 |
|---|---|
| 401 | 로그인 화면으로 보내요 (`api/client.js`에서 한 번에 처리) |
| 403 | 권한 오류 문구를 보여 줘요 |
| 409 | "이미 다른 담당자가 배정됨" 같은 문구를 보여 줘요 |
| 그 밖의 오류 | 일반 오류 문구를 보여 주고, 저장하려던 값은 원래대로 돌려요 |

### 권한
- 관제요원(`AGENT`)에게는 규칙 수정 버튼을 보여 주지 않아요.
- 버튼을 숨기는 건 편의일 뿐이에요. 실제 권한 검사는 백엔드가 해요.

### 비밀값
- 토큰, 비밀번호를 코드나 `console.log`에 남기지 않아요.
- 백엔드 주소 같은 설정은 `.env`에 두고, 이름만 `.env.example`에 적어요. `.env`는 커밋하지 않아요.
- 예시 데이터는 모의 데이터만 써요. IP는 `192.0.2.x`, `203.0.113.x`, `10.x`만 써요.

## 테스트
- 실행: `npm test` (Vitest)
- 백엔드 없이 돌아가요. MSW가 정해 둔 가짜 응답을 돌려줘요.
- 탐지 규칙이 맞는지는 다시 테스트하지 않아요. 화면은 "백엔드가 준 결과가 제대로 보이는가"만 확인해요.
- 테스트 파일 이름은 테스트 PDF를 따라요: `App`, `LoginPage`, `DashboardPage`, `RulesPage`, `AnomaliesPage`, `AnomalyDetailPage`, `ActivityLogsPage`, `EmployeeDetailPage`, `AlertBell`의 `.test.jsx`
- 테스트가 실패한 채로 PR을 올리지 않아요.

## 협업 규칙

### 기본 흐름
pull → 브랜치 → 작업·커밋 → push → PR → (Weo0o0 리뷰·merge)

- `pull`: 깃허브의 최신 main을 내 컴퓨터로 받아요.
- `push`: 내 브랜치를 깃허브로 올려요.
- `PR`: "내 브랜치를 main에 합쳐 주세요"라는 요청이에요.
- main에 직접 push하지 않아요.
- **merge는 Weo0o0만 해요.** 다른 팀원과 AI 도구는 PR까지만 올려요.
- force-push, 이미 push한 커밋의 rebase는 하지 않아요.

### 브랜치 이름
`<종류>/<담당>-<내용>` 형식이에요. 영어 소문자와 `-`만 써요.

| 종류 | 언제 | 예시 |
|---|---|---|
| feat | 새 기능 | `feat/be3-detection-account` |
| fix | 버그 수정 | `fix/fe2-anomaly-status-badge` |
| test | 테스트만 추가·수정 | `test/be4-assign-409` |
| docs | 문서만 수정 | `docs/be1-readme-setup` |
| refactor | 동작은 같고 코드 정리 | `refactor/be2-log-service` |

담당 표기: `be1`~`be4`, `fe1`~`fe2`.

### 커밋 메시지
`<종류>: <무엇을 했는지 한국어 한 줄>`
- 예: `feat: 심야·새벽 접속 규칙(ACC-01) 판정 추가`
- 예: `test: 담당자 중복 배정 409 테스트 추가`
- 한 커밋에는 한 가지 일만 담아요.

### "PR 진행해"라고 하면 (AI 도구용)
팀원이 AI 도구에게 "PR 진행해"라고 하면 아래 순서로 진행하고, **7번에서 반드시 멈춰요.**

1. `git checkout main` 후 `git pull`로 최신 main을 받아요.
2. 작업 브랜치가 없으면 위 "브랜치 이름" 규칙으로 만들어요. 있으면 그 브랜치로 옮기고 최신 main을 합쳐요.
3. 테스트를 돌려요(아래 "테스트" 절의 명령). **실패하면 여기서 멈추고** 실패한 테스트 이름과 이유를 알려요.
4. 위 "커밋 메시지" 형식으로 커밋해요. `.env`, 비밀값, 빌드 결과물은 커밋하지 않아요.
5. `git push -u origin <브랜치>`로 올려요.
6. PR을 열어요. 제목은 커밋 메시지 형식, 본문에는 아래 PR 양식을 채워요.
7. **멈춰요.** merge하지 않아요. PR 주소를 알려 주고 끝내요.

### PR 양식
```
## 무엇을 바꿨나요
- 

## 관련 항목
- 요구사항: (예: DR-01, ER-05)
- 테스트 케이스: (예: TC-01)

## 테스트 결과
- 실행한 명령:
- 결과: (통과 n개 / 실패 0개)

## 확인 부탁
- 
```

### merge 뒤
Weo0o0이 merge하면 봇이 맥미니 Orca AI 에이전트로 최신 main을 받아 전체 테스트를 돌리고, 오류가 있으면 Weo0o0에게 알려요.
