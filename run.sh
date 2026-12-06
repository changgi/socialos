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
uvicorn server:app --host 0.0.0.0 --port 8000 --reload
