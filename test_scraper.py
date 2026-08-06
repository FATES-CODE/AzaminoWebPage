"""test_scraper.py - 오늘 실제 있는 배 상세 정보 리스트 확인"""
import asyncio
import json
from scraper import fetch_all

async def main():
    schedules = await fetch_all()
    print(f"=== 오늘 실제 배 상세 정보 ({len(schedules)}건) ===\n")
    print(json.dumps(schedules, ensure_ascii=False, indent=2))

asyncio.run(main())
