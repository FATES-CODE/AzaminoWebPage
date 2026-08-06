import httpx, asyncio
from bs4 import BeautifulSoup

async def debug():
    async with httpx.AsyncClient() as client:
        resp = await client.get('https://toyoshingo.com/ckline/', follow_redirects=True, timeout=15,
            headers={'User-Agent': 'Mozilla/5.0'})
        soup = BeautifulSoup(resp.text, 'lxml')
        links = [a for a in soup.find_all('a', title=True) if '<dt>' in a['title']]

        for a in links:
            dl = BeautifulSoup(a['title'], 'lxml')
            dts = [d.get_text(strip=True) for d in dl.find_all('dt')]
            dds = [d.get_text(strip=True).lstrip(': ') for d in dl.find_all('dd')]
            data = dict(zip(dts, dds))
            vessel  = data.get('Vessel Name','')
            sailing = data.get('Sailing','')
            berth   = data.get('Berth Name','')
            print(f"  Vessel: {vessel:<25}  Sailing: {sailing:<25}  Berth: {berth}")

asyncio.run(debug())
