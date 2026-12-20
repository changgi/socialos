# 🎨 SocialOS — AI 소셜 미디어 운영 작업대

> **7개 전략 도구 + 30일 캘린더 + 카드뉴스 캔버스 에디터를 한 화면에**
> FastAPI 백엔드 · TypeScript 14,337줄 프론트 · Anthropic API

**전시 페이지** · https://socialos.archives.ai.kr

**KO / EN · 통합 자료 패키지** — 전시 페이지 오른쪽 위 `KO / EN` 토글(`?lang=en`·`localStorage` 유지). 버튼 하나로 안내문·프로젝트 요약(.doc)·전략 도구 7종·에디터 프리셋·업적 목록(.csv)을 브라우저 안에서 만들어 내려받습니다(외부 전송 0B).

---

## 왜 만들었나

소셜 미디어 운영은 “글 잘 쓰기”가 아니라 **매일 올리기**입니다.
전략을 세우고, 카드뉴스를 만들고, 한 달 캘린더에 얹고, 성과를 보는 일이 각각 다른 도구에 흩어져 있으면 며칠 만에 무너집니다.
SocialOS는 그 네 단계를 한 화면에 붙였습니다.

## 무엇이 들어 있나

| 영역 | 내용 |
|---|---|
| 전략 도구 7종 | 01 소셜 미디어 감사 · 02 30일 콘텐츠 캘린더 · 03 바이럴 훅 · 04 인게이지먼트 · 05 퍼스널 브랜드 · 06 세일즈 콘텐츠 · 07 성장 가속기 |
| 카드뉴스 에디터 | 캔버스에서 제목·본문 타이포, 굵기·이탤릭·자간, 그림자/글로우 프리셋 6종, 자동 크기 맞춤, 테마 |
| 캘린더·리마인더 | 30일 계획, 콘텐츠 캘린더 뷰, 발행 알림 |
| 기록·분석 | 히스토리, 버전 비교, 즐겨찾기, 도구별 도넛 차트, 패턴 분석 |
| 동기 부여 | 업적 18종, 목표 관리, 연속 사용 트래킹, AI 코치 |
| 내보내기 | PNG 이미지, 전략 텍스트, 프로필/템플릿 저장 |

## 실측

| 파일 | 줄 수 | 역할 |
|---|---|---|
| `static/app.ts` | 14,337 | 화면·상태·도구·에디터 전체 로직 |
| `static/app.js` | 16,668 | 브라우저 실행용 컴파일 결과 |
| `static/styles.css` | 351 | 다크 테마 디자인 시스템 |
| `server.py` | 271 | FastAPI · Anthropic 프록시 |
| `static/index.html` | — | 앱 셸 |

## 빠른 시작

```bash
# 1) 설치 — Python 3.10+
pip install -r requirements.txt

# 2) 환경변수
cp .env.example .env
# ANTHROPIC_API_KEY=sk-ant-...

# 3) 실행
python server.py
# → http://localhost:8000
```

`setup.bat` / `install.bat` / `run.bat`(Windows), `run.sh`(macOS·Linux)도 함께 들어 있습니다.

## 구조

```
server.py            FastAPI 서버 · Anthropic 프록시
static/
├── index.html       앱 셸
├── app.ts           전체 로직 (14,337줄)
├── app.js           컴파일 결과
└── styles.css       디자인 시스템
tsconfig.json        TypeScript 설정
requirements.txt     fastapi · uvicorn · anthropic · dotenv
```

## 보안·마스킹 노트

- 저장소에 API 키가 없습니다. `.env.example`은 `sk-ant-여기에-API키를-입력하세요` 자리표시자입니다.
- `.env`는 `.gitignore`로 제외했습니다.
- 앱은 사용자가 입력한 키를 서버 메모리에서만 사용하고 파일로 저장하지 않습니다.
- `/api/*` 는 같은 컴퓨터(루프백) 요청만 통과하고, 다른 주소에서 오면 `SOCIALOS_API_TOKEN`(`X-API-Token` 또는 `Authorization: Bearer`)이 맞아야 합니다. CORS 는 기본 «허용 없음»이고 `SOCIALOS_ALLOWED_ORIGINS` 로만 엽니다.
- `static/` 밖을 가리키는 정적 파일 경로(`../server.py` 등)는 403 으로 막습니다 — `tests/test_static_guard.py` 가 지킵니다.

## CI 워크플로

`.github/workflows/ci.yml` — push·PR `main` 마다 Python 3.12 로 ① `pip install -r requirements.txt pytest httpx`(시험 의존성) ② `python -m pytest -q`(서버 가드 시험) ③ 게이트 두 단계를 돌립니다.

- 게이트 자기시험 — `python3 scripts/gate_selftest.py`: 게이트(`pytest -q`)에 결함을 넣어 실제로 멈추는지 4케이스(깨끗한 상태 1 + 원격 `/api` 가드 제거 · CORS `*` 복원 · 정적 경로 탈출 가드 제거 3)
- 문서–코드 수치 동기화 — `python3 scripts/verify_doc_sync.py --gate`: README 실측 표의 `server.py` 271줄 · `static/app.ts` 14,337줄 · `static/app.js` 16,668줄을 저장소 실물과 대조

## 출처

- 원본: Claude 웹세션 「AI-powered social media strategy for 2026」 (SocialOS v11, 2026-03), `claude.ai/chat/b8e95641-b810-4116-901b-0631f22920bd`
- 산출물: `socialos_v11.zip` (13파일)
- 정리: 2026-12-06, 공개 저장소로 이관
