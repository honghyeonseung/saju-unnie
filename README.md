# Saju Unnie — Cloudflare 배포 안내

이 폴더가 그대로 GitHub 저장소(saju-unnie)에 올라가요.

- `public/index.html` : 사이트 화면
- `functions/api/reading.js` : AI 풀이 서버 (방문자 로그인 없음, 무료 AI 우선 사용)

## Cloudflare 연결 순서 (처음 한 번)

1. Cloudflare에 로그인 → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**
2. GitHub를 연결하고 **saju-unnie** 저장소 선택
3. 빌드 설정
   - Framework preset: **None**
   - Build command: **비워 두기**
   - Build output directory: **public**
4. **Save and Deploy** → 주소가 생겨요 (예: saju-unnie.pages.dev)

## 무료 AI 연결 (둘 다 해 두면 하나가 바닥나도 다른 쪽이 이어받아요)

**1) Google Gemini 무료 키 (1순위)**
1. aistudio.google.com 에 구글 계정으로 들어가 **Get API key** → 키 만들기 (카드 등록 안 함)
2. Cloudflare 프로젝트 → **Settings** → **Variables and Secrets** → **Add**
   - 종류 **Secret**, 이름 `GEMINI_API_KEY`, 값에 키 붙여 넣기

**2) Cloudflare Workers AI (2순위, 키 필요 없음)**
1. 프로젝트 → **Settings** → **Bindings** → **Add** → **Workers AI**
2. 이름(Variable name)을 `AI` 로 저장

설정을 바꾼 뒤에는 **Deployments**에서 다시 배포(Retry deployment)해 주세요.

## 선택 설정

| 이름 | 뜻 | 기본값 |
|---|---|---|
| `PROVIDERS` | AI를 시도하는 순서 | gemini,workers-ai,anthropic |
| `GEMINI_MODEL` | Gemini 모델 이름 | gemini-flash-latest |
| `DAILY_LIMIT` | 한 사람이 하루에 볼 수 있는 AI 풀이 횟수 | 5 |
| `ANTHROPIC_API_KEY` | (나중에) 유료 Claude. 손님 결제금으로 비용을 내요 | 없음 |
| `PAYWALL` | 유료 시작할 때 `on` | 꺼짐 |

하루 횟수 제한을 쓰려면 KV 저장소가 필요해요.
Workers & Pages → KV → 저장소 하나 만들기 → 프로젝트 Settings → Bindings → KV namespace 추가, 이름 `LIMITS`.

## 꼭 지킬 것

- API 키는 채팅, 카톡, 사진 어디에도 올리지 마세요. Cloudflare Secret에만 넣어요.
