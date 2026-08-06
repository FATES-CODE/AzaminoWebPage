"""
update_gsheet.py
GCP Secret Manager(projects/499833303253/secrets/shipping-information)에서 
인증 JSON을 가져와 구글 시트에 스케줄 자동 업데이트
"""

import sys
import os
import json
import asyncio
import gspread
from google.cloud import secretmanager
from scraper import fetch_all

# 구글 시트 제목
SPREADSHEET_NAME = "일본-한국 출항 스케줄"

# GCP Secret Manager 시크릿 경로 (최신 버전 'latest' 지정)
SECRET_PATH = "projects/499833303253/secrets/shipping-information/versions/latest"


def get_credentials_from_secret_manager(secret_path: str) -> dict:
    """
    GCP Secret Manager 금고에서 JSON 서비스 계정키를 읽어와 dict로 반환합니다.
    """
    client = secretmanager.SecretManagerServiceClient()
    response = client.access_secret_version(request={"name": secret_path})
    secret_json_str = response.payload.data.decode("UTF-8")
    return json.loads(secret_json_str)


async def update_google_sheet():
    print("1. 오늘 입출항 선박 데이터를 수집 중입니다...")
    schedules = await fetch_all()
    print(f"   -> 총 {len(schedules)}건의 입출항 데이터 수집 완료.")

    print("\n2. GCP Secret Manager에서 인증 키를 불러오는 중...")
    try:
        # Secret Manager에서 키 획득
        creds_dict = get_credentials_from_secret_manager(SECRET_PATH)
        print("   -> Secret Manager 인증 정보 획득 성공!")
        
        # 파일 대신 dict 기반으로 gspread 인증
        gc = gspread.service_account_from_dict(creds_dict)

        # 구글 시트 열기
        try:
            sh = gc.open(SPREADSHEET_NAME)
        except gspread.exceptions.SpreadsheetNotFound:
            print(f"\n[오류] 구글 시트 '{SPREADSHEET_NAME}'를 찾을 수 없습니다.")
            print("구글 시트를 생성하신 후, 서비스 계정 이메일로 '편집자' 공유를 완료했는지 확인해주세요.")
            return

        worksheet = sh.sheet1

        print("3. 구글 시트에 데이터를 업데이트하는 중...")
        worksheet.clear()

        headers = [
            "선사", 
            "선박명", 
            "항차번호", 
            "도착시간 (Arrival)", 
            "접안시간 (Berthing)", 
            "출항시간 (Sailing)", 
            "터미널"
        ]
        
        rows = [headers]
        for item in schedules:
            rows.append([
                item.get("carrier", ""),
                item.get("vessel_name", ""),
                item.get("voyage", ""),
                item.get("arrival", "") or "",
                item.get("berthing", "") or "",
                item.get("sailing", "") or "",
                item.get("terminal", "") or ""
            ])

        worksheet.update(values=rows, range_name="A1")
        print(f"\n🎉 성공적으로 구글 시트('{SPREADSHEET_NAME}')에 {len(schedules)}건을 업데이트했습니다!")

    except Exception as e:
        print(f"\n[오류 발생] {e}")


if __name__ == "__main__":
    asyncio.run(update_google_sheet())
