"""
main.py
FastAPI 서버 - 8080 포트
클라이언트가 한 번 요청하면 toyoshingo.com 10개 선사를 병렬로 긁어서
오늘 일본→한국 출항 배 정보를 통합 JSON으로 반환한다.
"""

from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware
from scraper import fetch_all, CARRIERS

app = FastAPI(
    title="일본→한국 출항 스케줄 Aggregation API",
    description="toyoshingo.com 10개 선사를 병렬 수집, 당일 출항 배 정보를 통합 반환",
    version="1.0.0"
)

# CORS (브라우저에서 직접 호출할 때 필요)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
async def root():
    return {
        "message": "일본→한국 출항 스케줄 API",
        "endpoints": {
            "전체 선사 당일 스케줄": "GET /api/schedules",
            "특정 선사만":          "GET /api/schedules?carriers=HMM,SINOKOR",
            "선사 목록":            "GET /api/carriers",
        }
    }


@app.get("/api/carriers")
async def list_carriers():
    """지원하는 선사 목록 반환"""
    return {
        "carriers": [
            {"name": name, "slug": slug, "url": f"https://toyoshingo.com/{slug}"}
            for name, slug in CARRIERS.items()
        ]
    }


@app.get("/api/schedules")
async def get_schedules(
    carriers: str = Query(
        default=None,
        description="쉼표로 구분된 선사명. 예: HMM,SINOKOR,COSCO (미입력 시 전체)"
    )
):
    """
    당일(오늘, JST 기준) 일본→한국 출항 스케줄 조회.

    오늘 실제 배가 존재하는 항목들의 상세 정보 JSON 배열만 반환.
    """
    if carriers:
        # 요청한 선사만 필터
        requested = [c.strip().upper() for c in carriers.split(",")]
        target = {
            name: slug
            for name, slug in CARRIERS.items()
            if name.upper() in requested
        }
        if not target:
            return {"error": f"요청한 선사를 찾을 수 없습니다: {carriers}", "available": list(CARRIERS.keys())}
    else:
        target = None  # 전체

    result = await fetch_all(target)
    return result
