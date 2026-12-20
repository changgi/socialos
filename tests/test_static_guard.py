"""정적 파일 경로 탈출 가드 회귀 시험.

server.py 의 `serve_static` 은 `static/` 밖을 가리키는 경로(`../server.py` 등)를
`target.relative_to(STATIC_DIR)` 로 막고 403 을 돌려준다. 이 가드가 사라지면
서버 소스·`.env` 같은 작업 폴더 파일이 그대로 내려간다(경로 순회 · CWE-22).
"""

from __future__ import annotations

import asyncio
import os
import sys

import httpx

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

import server  # noqa: E402


def get(path: str, host: str = "127.0.0.1"):
    async def run():
        transport = httpx.ASGITransport(app=server.app, client=(host, 5555))
        async with httpx.AsyncClient(transport=transport, base_url="http://test") as c:
            return await c.get(path)

    return asyncio.run(run())


def test_static_file_is_served():
    r = get("/styles.css")
    assert r.status_code == 200, r.text
    assert "text/css" in r.headers.get("content-type", "")


def test_static_path_traversal_is_refused():
    # `..%2f` 로 인코딩해야 클라이언트가 경로를 접어 버리지 않고 서버까지 도착한다
    r = get("/..%2fserver.py")
    assert r.status_code == 403, f"{r.status_code} {r.text[:120]}"
    assert "FastAPI" not in r.text
