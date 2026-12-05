import asyncio, json, sys
from playwright.async_api import async_playwright

SECTIONS = [
    "first-class", "ch1-1", "ch1-2", "ch1-3",
    "ch2-1", "ch2-2", "ch2-3", "campus",
    "ch3-1", "ch3-2", "ch3-3",
    "ch4-1", "ch4-2", "ch4-3", "ch4-4",
    "ch5-1", "ch5-2", "ch5-3", "ch6", "food", "appendix",
]

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(executable_path="/usr/bin/google-chrome", headless=False, args=["--no-sandbox"])
        page = await browser.new_page(viewport={"width": 1440, "height": 900}, device_scale_factor=1)
        errors = []
        page.on("console", lambda m: errors.append(f"{m.type}: {m.text}") if m.type in ("error",) else None)
        page.on("pageerror", lambda e: errors.append(f"pageerror: {e}"))
        await page.goto("http://127.0.0.1:4173/#/", wait_until="networkidle")
        await page.wait_for_timeout(800)
        await page.screenshot(path="shots/shelf.png")
        await page.goto("http://127.0.0.1:4173/#/geo", wait_until="networkidle")
        await page.wait_for_timeout(1200)
        await page.screenshot(path="shots/cover.png")
        await page.goto("http://127.0.0.1:4173/#/hist", wait_until="networkidle")
        await page.wait_for_timeout(600)
        await page.screenshot(path="shots/history.png")
        await page.goto("http://127.0.0.1:4173/#/toc", wait_until="networkidle")
        await page.wait_for_timeout(600)
        await page.screenshot(path="shots/toc.png")
        for sid in SECTIONS:
            await page.goto(f"http://127.0.0.1:4173/#/s/{sid}", wait_until="networkidle")
            await page.wait_for_timeout(1300)
            await page.screenshot(path=f"shots/{sid}.png")
            print("shot", sid, "errors", len(errors))
        # mobile
        mob = await browser.new_page(viewport={"width": 390, "height": 844}, device_scale_factor=2, is_mobile=True, has_touch=True)
        mob.on("pageerror", lambda e: errors.append(f"mob pageerror: {e}"))
        await mob.goto("http://127.0.0.1:4173/#/", wait_until="networkidle")
        await mob.wait_for_timeout(800)
        await mob.screenshot(path="shots/mobile-shelf.png")
        for sid in ["first-class", "ch1-2", "ch2-2", "ch4-4"]:
            await mob.goto(f"http://127.0.0.1:4173/#/s/{sid}", wait_until="networkidle")
            await mob.wait_for_timeout(1200)
            await mob.screenshot(path=f"shots/mobile-{sid}.png")
        print("ERRORS:", json.dumps(errors[:40], ensure_ascii=False, indent=1))
        await browser.close()

asyncio.run(main())
