"""원격 접속 가드 회귀 시험 — socialos 서버가 아무나 부를 수 있는 열린 프록시였던 결함.

원래: run.sh 가 `--host 0.0.0.0` 으로 열고 /api/* 에 인증이 없어, 같은 네트워크의 누구나
사용자의 ANTHROPIC_API_KEY 로 모델을 부를 수 있었다. 또 그 키 앞자리를 socialos.log 에 남겼다.
지금: 같은 컴퓨터 요청만 통과, 다른 주소는 SOCIALOS_API_TOKEN 이 맞아야 한다.
"""

from __future__ import annotations

import asyncio
import os
import sys

import httpx
import pytest

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

import server  # noqa: E402  (import 시점에 .env·로깅·앱 구성)


def call(path: str, host: str, headers: dict | None = None, method: str = "POST"):
    async def run():
        transport = httpx.ASGITransport(app=server.app, client=(host, 5555))
        async with httpx.AsyncClient(transport=transport, base_url="http://test") as c:
            return await c.request(method, path, headers=headers or {}, json={})

    return asyncio.run(run())


def test_loopback_api_request_passes_guard():
    # 본문이 비어 422 가 나더라도 «가드 통과»는 확인된다(401 이 아니면 통과)
    r = call("/api/call", host="127.0.0.1")
    assert r.status_code != 401, r.text


def test_remote_api_request_without_token_is_refused(monkeypatch):
    monkeypatch.delenv("SOCIALOS_API_TOKEN", raising=False)
    r = call("/api/call", host="192.168.0.24")
    assert r.status_code == 401, r.text
    assert "SOCIALOS_API_TOKEN" in r.text


def test_remote_api_request_with_wrong_token_is_refused(monkeypatch):
    monkeypatch.setattr(server, "API_TOKEN", "s3cret-token")
    assert call("/api/call", host="192.168.0.24", headers={"X-API-Token": "nope"}).status_code == 401
    # 틀린 Bearer 도 거부
    assert call("/api/call", host="192.168.0.24", headers={"Authorization": "Bearer nope"}).status_code == 401


def test_remote_api_request_with_token_passes(monkeypatch):
    monkeypatch.setattr(server, "API_TOKEN", "s3cret-token")
    for headers in ({"X-API-Token": "s3cret-token"}, {"Authorization": "Bearer s3cret-token"}):
        r = call("/api/call", host="192.168.0.24", headers=headers)
        assert r.status_code != 401, r.text


def test_static_and_health_stay_open(monkeypatch):
    monkeypatch.delenv("SOCIALOS_API_TOKEN", raising=False)
    assert call("/health", host="192.168.0.24", method="GET").status_code == 200


def test_cors_is_not_wildcard():
    # 기본값에서는 남의 출처에 CORS 허용 헤더를 주지 않는다
    r = call("/api/call", host="127.0.0.1", headers={"Origin": "https://evil.example"})
    assert r.headers.get("access-control-allow-origin") in (None, "")


def test_api_key_is_not_written_to_log():
    # 로그 파일에 키 앞자리가 남지 않는다(설정 여부만 남긴다)
    from pathlib import Path

    log_path = Path(server.LOG_FILE)
    if not log_path.exists():
        pytest.skip("로그 파일이 아직 없다")
    key = server._api_key
    if not key:
        pytest.skip("이 환경에는 ANTHROPIC_API_KEY 가 없다")
    assert key[:12] not in log_path.read_text(encoding="utf-8", errors="replace")
