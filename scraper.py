"""
scraper.py
toyoshingo.com 각 선사 페이지를 파싱해서 오늘 출항하는 배 정보를 추출한다.

데이터 위치: <a title="<dl>...</dl>"> 의 title 속성 안에 dt/dd 형태로 들어있음
  - Vessel Name
  - Voyage
  - Arrival
  - Berthing
  - Sailing  ← 출항시간 (이게 핵심)
  - Terminal Name
"""

import re
import httpx
from datetime import date, datetime
from bs4 import BeautifulSoup
from zoneinfo import ZoneInfo

JST = ZoneInfo("Asia/Tokyo")

# toyoshingo.com 선사별 URL 슬러그
CARRIERS = {
    # 기존 선사
    "HMM":         "hmm",
    "SINOKOR":     "sinokor",
    "HEUNG A":     "heunga",
    "CK LINE":     "ckline",
    "COSCO":       "cosco",
    "HAPAG-LLOYD": "hapag",
    "YANG MING":   "yangming",
    "STAROCEAN":   "starocean",
    "HASCO":       "hasco",
    "SMC":         "smc",
    # 추가 선사 (MAERSK, MSC, ONE 등)
    "MAERSK":      "maersk",
    "MSC":         "msc",
    "ONE":         "one",
    "EVERGREEN":   "evergreen",
    "CMA CGM":     "cmacgm",
    "TS LINES":    "tslines",
    "PANCON":      "pancon",
    "TCLC":        "tclc",
    "SITC":        "sitc",
    "WANHAI":      "wanhai",
    "NAMSUNG":     "namsung",
    "DONGJIN":     "dongjin",
}

BASE_URL = "https://toyoshingo.com"
HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
}


def parse_dt_dd(title_html: str) -> dict:
    """
    <dl><dt>키</dt><dd>: 값</dd>...</dl> 구조를 dict로 변환.
    """
    soup = BeautifulSoup(title_html, "lxml")
    result = {}
    keys = [dt.get_text(strip=True) for dt in soup.find_all("dt")]
    vals = [dd.get_text(strip=True).lstrip(": ").strip() for dd in soup.find_all("dd")]
    for k, v in zip(keys, vals):
        result[k] = v
    return result


def extract_datetime(raw: str) -> str | None:
    """
    '2026/08/05 16:00' 또는 '2026/08/05' → 그대로 반환
    빈 문자열이거나 '--OMIT--' 이면 None 반환
    """
    raw = raw.strip()
    if not raw or raw.startswith("--"):
        return None
    return raw


def is_today(dt_str: str | None, today: date) -> bool:
    """날짜 문자열이 오늘인지 확인."""
    if not dt_str:
        return False
    try:
        d = datetime.strptime(dt_str[:10], "%Y/%m/%d").date()
        return d == today
    except ValueError:
        return False


def is_active_today(berthing: str | None, sailing: str | None, today: date) -> bool:
    """
    오늘 '활성' 상태인 배인지 판단:
    - 오늘 Berthing(입항)이 있거나
    - 오늘 Sailing(출항)이 있으면 True
    → SUNNY FREESIA처럼 오늘 입항해서 내일 출항하는 배도 포함됨
    """
    return is_today(berthing, today) or is_today(sailing, today)


def parse_carrier_page(html: str, carrier_name: str, today: date) -> list[dict]:
    """
    선사 페이지 HTML에서 오늘 출항하는 배 정보만 추출.
    """
    soup = BeautifulSoup(html, "lxml")
    results = []

    # 스케줄 항목은 title 속성에 <dl>...</dl> 포함한 <a> 태그
    for a in soup.find_all("a", title=True):
        title = a["title"]
        if "<dt>" not in title:
            continue

        data = parse_dt_dd(title)

        vessel  = data.get("Vessel Name", "").strip()
        voyage  = data.get("Voyage", "").strip()
        arrival = extract_datetime(data.get("Arrival", ""))
        berth   = extract_datetime(data.get("Berthing", ""))
        sailing = extract_datetime(data.get("Sailing", ""))
        terminal= data.get("Terminal Name", data.get("Berth Name", "")).strip()

        if not vessel:
            continue

        # 오늘 입항(Berthing) 또는 출항(Sailing) 중 하나라도 있으면 포함
        if not is_active_today(berth, sailing, today):
            continue

        results.append({
            "carrier":      carrier_name,
            "vessel_name":  vessel,
            "voyage":       voyage,
            "arrival":      arrival,
            "berthing":     berth,
            "sailing":      sailing,
            "terminal":     terminal,
        })

    # 중복 제거 (동일 vessel+voyage 가 여러 항구 div에 중복 등장할 수 있음)
    seen = set()
    unique = []
    for r in results:
        key = (r["vessel_name"], r["voyage"], r["sailing"])
        if key not in seen:
            seen.add(key)
            unique.append(r)

    return unique


async def fetch_carrier(client: httpx.AsyncClient, carrier_name: str, slug: str, today: date) -> dict:
    """
    단일 선사 페이지를 비동기로 가져와서 파싱.
    """
    url = f"{BASE_URL}/{slug}"
    try:
        resp = await client.get(url, headers=HEADERS, timeout=15, follow_redirects=True)
        resp.raise_for_status()
        schedules = parse_carrier_page(resp.text, carrier_name, today)
        return {
            "carrier":   carrier_name,
            "url":       url,
            "status":    "ok",
            "count":     len(schedules),
            "has_ship":  len(schedules) > 0,  # ← 핵심: 오늘 배가 있는지 없는지
            "schedules": schedules,
        }
    except Exception as e:
        return {
            "carrier":   carrier_name,
            "url":       url,
            "status":    "error",
            "error":     str(e),
            "count":     0,
            "has_ship":  False,
            "schedules": [],
        }


async def fetch_all(carriers: dict | None = None) -> list[dict]:
    """
    모든 선사(또는 지정 선사)를 병렬로 가져와서
    오늘 실제 운항/입출항하는 배들의 상세 정보 리스트만 평탄화하여 반환.
    """
    import asyncio
    if carriers is None:
        carriers = CARRIERS

    today = datetime.now(JST).date()

    async with httpx.AsyncClient() as client:
        tasks = [
            fetch_carrier(client, name, slug, today)
            for name, slug in carriers.items()
        ]
        results = await asyncio.gather(*tasks)

    # 오늘 실제 배 정보만 평탄화 (flatten)
    all_schedules = []
    for r in results:
        if r.get("schedules"):
            all_schedules.extend(r["schedules"])

    return all_schedules
