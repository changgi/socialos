"""SocialOS – FastAPI backend"""
from __future__ import annotations
import hmac, json, os, sys, pathlib, traceback, logging, time
from datetime import datetime
from typing import Any

# ── 로깅 설정 ──────────────────────────────────────────────────────────────────
LOG_FILE = pathlib.Path(__file__).resolve().parent / "socialos.log"

# delay=True : 실제 첫 로그 기록 시점에 파일 열기 (Windows 잠금 충돌 방지)
_file_handler = logging.FileHandler(str(LOG_FILE), encoding="utf-8", delay=True)
_file_handler.setFormatter(logging.Formatter("%(asctime)s [%(levelname)s] %(message)s", "%Y-%m-%d %H:%M:%S"))
_stream_handler = logging.StreamHandler(sys.stdout)
_stream_handler.setFormatter(logging.Formatter("%(asctime)s [%(levelname)s] %(message)s", "%Y-%m-%d %H:%M:%S"))

logging.basicConfig(
    level=logging.DEBUG,
    handlers=[_file_handler, _stream_handler],
)
log = logging.getLogger("socialos")
log.info("=" * 60)
log.info("SocialOS 서버 시작")
log.info(f"Python: {sys.version}")
log.info(f"PID: {os.getpid()}")
log.info(f"CWD: {os.getcwd()}")
log.info(f"__file__: {pathlib.Path(__file__).resolve()}")
log.info(f"로그파일: {LOG_FILE}")
log.info("=" * 60)

# ── .env ──────────────────────────────────────────────────────────────────────
try:
    from dotenv import load_dotenv
    result = load_dotenv()
    log.info(f".env 로드: {'성공' if result else '파일 없음 (시스템 환경변수 사용)'}")
except ImportError:
    log.warning("python-dotenv 미설치 → 시스템 환경변수만 사용")
except Exception as e:
    log.error(f".env 로드 실패: {e}\n{traceback.format_exc()}")

# ── 패키지 임포트 ──────────────────────────────────────────────────────────────
try:
    import anthropic
    log.info(f"anthropic SDK: {anthropic.__version__}")
except Exception as e:
    log.critical(f"anthropic 임포트 실패: {e}\n{traceback.format_exc()}")
    sys.exit(1)

try:
    from fastapi import FastAPI, HTTPException, Request
    from fastapi.middleware.cors import CORSMiddleware
    from fastapi.responses import FileResponse, JSONResponse, StreamingResponse
    from pydantic import BaseModel
    import fastapi, uvicorn
    log.info(f"fastapi: {fastapi.__version__}, uvicorn: {uvicorn.__version__}")
except Exception as e:
    log.critical(f"fastapi 임포트 실패: {e}\n{traceback.format_exc()}")
    sys.exit(1)

# ── static 폴더 탐색 ───────────────────────────────────────────────────────────
def _find_static() -> pathlib.Path:
    candidates = [
        pathlib.Path(__file__).resolve().parent / "static",
        pathlib.Path(sys.argv[0]).resolve().parent / "static",
        pathlib.Path.cwd() / "static",
        pathlib.Path.cwd().parent / "static",
    ]
    log.info("static/ 폴더 탐색 시작:")
    for p in candidates:
        exists = p.is_dir()
        has_index = (p / "index.html").exists() if exists else False
        log.info(f"  {p}  →  폴더:{exists}  index.html:{has_index}")
        if exists and has_index:
            log.info(f"✅ static 폴더 확정: {p}")
            # 폴더 내 파일 목록 출력
            files = list(p.iterdir())
            log.info(f"  포함 파일: {[f.name for f in files]}")
            return p
    msg = "static/index.html 을 찾을 수 없습니다!\n탐색한 경로:\n" + "\n".join(f"  {p}" for p in candidates)
    log.critical(msg)
    raise RuntimeError(msg)

try:
    STATIC_DIR = _find_static()
except Exception as e:
    log.critical(f"static 폴더 탐색 실패: {e}")
    sys.exit(1)

# ── API key ───────────────────────────────────────────────────────────────────
_api_key = os.environ.get("ANTHROPIC_API_KEY", "")
if _api_key:
    # 키 앞자리조차 남기지 않는다 — socialos.log 는 작업 폴더에 그대로 남고, 앞자리만으로도
    # 키 종류·계정이 드러나며 로그를 공유·백업할 때 함께 새어 나간다.
    log.info("API Key: 설정됨 ✓ (값은 로그에 남기지 않음)")
else:
    log.warning("ANTHROPIC_API_KEY 없음 — AI 기능 사용 불가. .env 파일을 확인하세요.")

PORT = int(os.environ.get("PORT", "8000"))
log.info(f"PORT: {PORT}")

try:
    client = anthropic.Anthropic(api_key=_api_key)
    log.info("Anthropic 클라이언트 초기화 완료")
except Exception as e:
    log.critical(f"Anthropic 클라이언트 초기화 실패: {e}\n{traceback.format_exc()}")
    sys.exit(1)

# ── App ───────────────────────────────────────────────────────────────────────
app = FastAPI()
# CORS: 화면은 이 서버가 같은 출처로 내려 주므로 기본값은 «허용 없음»(같은 출처만).
#   다른 출처에서 부를 일이 있으면 SOCIALOS_ALLOWED_ORIGINS 에 쉼표로 적는다.
#   예전처럼 "*" 로 열어 두면 아무 웹사이트나 방문자 브라우저에서 이 서버의 키를 쓸 수 있었다.
_allowed_origins = [
    o.strip() for o in os.environ.get("SOCIALOS_ALLOWED_ORIGINS", "").split(",") if o.strip()
]
app.add_middleware(
    CORSMiddleware,
    allow_origins=_allowed_origins,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type", "X-API-Token", "Authorization"],
)

# ── 접속 제한 ────────────────────────────────────────────────────────────────
# 이 서버는 사용자의 Anthropic 키로 모델을 부른다. run.sh 가 0.0.0.0 으로 열어 두어
# 같은 와이파이의 누구나(포트가 열려 있으면 인터넷에서도) /api/stream 을 불러 키를 쓸 수 있었다.
# 같은 컴퓨터(루프백) 요청은 그대로 받고, 다른 주소에서 온 /api/* 요청은 SOCIALOS_API_TOKEN 이 맞아야 한다.
LOOPBACK_HOSTS = {"127.0.0.1", "::1", "localhost", "testclient", None, ""}
API_TOKEN = os.environ.get("SOCIALOS_API_TOKEN", "")


def _is_loopback(host: str | None) -> bool:
    return (host or "") in LOOPBACK_HOSTS


@app.middleware("http")
async def guard_remote_api(request: Request, call_next):
    if request.url.path.startswith("/api/") and not _is_loopback(
        request.client.host if request.client else None
    ):
        given = request.headers.get("x-api-token") or ""
        auth = request.headers.get("authorization") or ""
        if not given and auth.lower().startswith("bearer "):
            given = auth[7:].strip()
        if not API_TOKEN or not hmac.compare_digest(given, API_TOKEN):
            log.warning(f"원격 /api 요청 차단: {request.client.host if request.client else '?'}")
            return JSONResponse(
                {
                    "detail": (
                        "이 서버는 같은 컴퓨터에서만 열려 있습니다 — 다른 기기에서 쓰려면 "
                        "서버에 SOCIALOS_API_TOKEN 을 설정하고 X-API-Token 머리글로 보내세요"
                    )
                },
                status_code=401,
            )
    return await call_next(request)


# ── 요청 로깅 미들웨어 ────────────────────────────────────────────────────────
@app.middleware("http")
async def log_requests(request: Request, call_next):
    start = time.time()
    log.debug(f"→ {request.method} {request.url.path}")
    try:
        response = await call_next(request)
        elapsed = (time.time() - start) * 1000
        log.debug(f"← {request.method} {request.url.path}  {response.status_code}  {elapsed:.1f}ms")
        return response
    except Exception as e:
        elapsed = (time.time() - start) * 1000
        log.error(f"✗ {request.method} {request.url.path}  오류  {elapsed:.1f}ms\n{traceback.format_exc()}")
        raise

# ── Schemas ───────────────────────────────────────────────────────────────────
class Message(BaseModel):
    role: str
    content: str

class StreamRequest(BaseModel):
    system: str = ""
    messages: list[Message]
    max_tokens: int = 4000

class CallRequest(BaseModel):
    system: str = ""
    messages: list[Message]
    max_tokens: int = 1000

# ── API 라우트 ────────────────────────────────────────────────────────────────
@app.post("/api/stream")  # nextsast:ignore VIBE-AUTH-MISSING — guard_remote_api 미들웨어가 모든 /api/* 원격 요청에 SOCIALOS_API_TOKEN을 요구 — 라우트 줄에 안 보일 뿐
async def stream_endpoint(body: StreamRequest):
    log.info(f"/api/stream 호출 | 메시지수:{len(body.messages)} | max_tokens:{body.max_tokens}")  # nextsast:ignore KR-GOV-KISA-LOG-PII-001 — 메시지 개수·max_tokens 수치만 로그에 출력 — 사용자 메시지 내용 없음
    def generate():
        try:
            with client.messages.stream(
                model="claude-sonnet-4-20250514",
                max_tokens=body.max_tokens,
                system=body.system,
                messages=[m.model_dump() for m in body.messages],
            ) as s:
                for text in s.text_stream:
                    yield f"data: {json.dumps({'text': text})}\n\n"
            yield "data: [DONE]\n\n"
            log.info("/api/stream 완료")
        except anthropic.APIError as e:
            log.error(f"/api/stream API 오류: {e}\n{traceback.format_exc()}")
            yield f"data: {json.dumps({'error': str(e)})}\n\n"
        except Exception as e:
            log.error(f"/api/stream 예상치 못한 오류: {e}\n{traceback.format_exc()}")
            yield f"data: {json.dumps({'error': str(e)})}\n\n"
    return StreamingResponse(generate(), media_type="text/event-stream",
                             headers={"Cache-Control": "no-cache", "X-Accel-Buffering": "no"})

@app.post("/api/call")
async def call_endpoint(body: CallRequest) -> dict[str, Any]:
    log.info(f"/api/call 호출 | 메시지수:{len(body.messages)} | max_tokens:{body.max_tokens}")  # nextsast:ignore KR-GOV-KISA-LOG-PII-001 — 메시지 개수·max_tokens 수치만 로그에 출력 — 사용자 메시지 내용 없음
    try:
        msg = client.messages.create(
            model="claude-sonnet-4-20250514",
            max_tokens=body.max_tokens,
            system=body.system,
            messages=[m.model_dump() for m in body.messages],
        )
        log.info("/api/call 완료")
        return {"text": msg.content[0].text}
    except anthropic.APIError as e:
        log.error(f"/api/call API 오류: {e}\n{traceback.format_exc()}")
        raise HTTPException(status_code=502, detail=str(e))
    except Exception as e:
        log.error(f"/api/call 예상치 못한 오류: {e}\n{traceback.format_exc()}")
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/health")
def health():
    log.debug("/health 체크")
    return {
        "status": "ok",
        "static": str(STATIC_DIR),
        "api_key": bool(_api_key),
        "port": PORT,
        "time": datetime.now().isoformat(),
    }

# ── 정적 파일 라우트 ──────────────────────────────────────────────────────────
@app.get("/")
async def index():
    path = STATIC_DIR / "index.html"
    log.debug(f"/ → {path}  exists:{path.exists()}")
    if not path.exists():
        log.error(f"index.html 없음: {path}")
        raise HTTPException(status_code=500, detail=f"index.html not found: {path}")
    return FileResponse(str(path))

@app.get("/{full_path:path}")
async def serve_static(full_path: str):
    target = (STATIC_DIR / full_path).resolve()
    log.debug(f"/{full_path} → {target}  exists:{target.is_file()}")

    # 경로 탈출 방지
    try:
        target.relative_to(STATIC_DIR.resolve())
    except ValueError:
        log.warning(f"경로 탈출 시도 차단: {full_path}")
        raise HTTPException(status_code=403)

    if target.is_file():
        return FileResponse(str(target))

    # SPA fallback
    log.debug(f"/{full_path} → 파일 없음, index.html fallback")
    return FileResponse(str(STATIC_DIR / "index.html"))

log.info("라우트 등록 완료. 서버 준비됨.")
