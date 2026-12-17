#!/bin/bash
# SocialOS v11 실행 스크립트 (Mac / Linux)
cd "$(dirname "$0")"

# .env 파일 로드
if [ -f ".env" ]; then
    export $(grep -v '^#' .env | grep -v '^\s*$' | xargs)
    echo "✅ .env 파일 로드 완료"
else
    if [ -f ".env.example" ]; then
        echo "⚠️  .env 파일이 없습니다."
        echo "    .env.example 을 복사 후 API 키를 입력하세요:"
        echo "    cp .env.example .env && nano .env"
        exit 1
    fi
fi

if [ -z "$ANTHROPIC_API_KEY" ]; then
    echo "⚠️  ANTHROPIC_API_KEY 가 없습니다. .env 파일을 확인하세요."
    read -p "API Key 직접 입력 (sk-ant-...): " ANTHROPIC_API_KEY
    export ANTHROPIC_API_KEY
fi

echo "🔵 TypeScript 컴파일 중..."
tsc
echo "✅ 컴파일 완료"
echo "🚀 SocialOS 서버 시작: http://localhost:8000"
# 기본은 이 컴퓨터에서만(127.0.0.1). 다른 기기에서 열려면 .env 에
#   SOCIALOS_HOST=0.0.0.0 과 SOCIALOS_API_TOKEN=<긴 임의값> 을 함께 넣는다.
uvicorn server:app --host "${SOCIALOS_HOST:-127.0.0.1}" --port 8000 --reload
