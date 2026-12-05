import asyncio, sys
from playwright.async_api import async_playwright

SECTIONS = sys.argv[1:] or ["ch3-2", "ch2-2", "ch1-1", "ch5-2", "first-class"]

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(executable_path="/usr/bin/google-chrome", headless=False, args=["--no-sandbox"])
        page = await browser.new_page(viewport={"width": 1440, "height": 900}, device_scale_factor=1)
        errors = []
        page.on("pageerror", lambda e: errors.append(f"pageerror: {e}"))
        for sid in SECTIONS:
            await page.goto(f"http://127.0.0.1:4173/#/s/{sid}", wait_until="networkidle")
            await page.wait_for_timeout(1200)
            await page.screenshot(path=f"shots/{sid}.png")
            print("shot", sid)
        print("ERRORS:", errors[:10])
        await browser.close()

asyncio.run(main())
