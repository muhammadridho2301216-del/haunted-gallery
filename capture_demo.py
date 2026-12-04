import time
from playwright.sync_api import sync_playwright

BASE = "http://127.0.0.1:3102"
OUT = "/home/hatch/workspace/kiroween-haunted-gallery/demo-frames"

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path="/home/hatch/.cache/ms-playwright/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell")
    ctx = browser.new_context(viewport={"width": 1280, "height": 720}, record_video_dir=OUT, record_video_size={"width": 1280, "height": 720})
    page = ctx.new_page()
    page.goto(BASE + "/", wait_until="networkidle")
    page.wait_for_timeout(3500)
    page.click("text=Enter the Gallery")
    page.wait_for_timeout(3500)
    # vote on a couple of photos
    page.locator("button", has_text="Vote for this costume").nth(0).click()
    page.wait_for_timeout(1200)
    page.locator("button", has_text="Vote for this costume").nth(2).click()
    page.wait_for_timeout(1500)
    # search demo
    page.fill("input[placeholder*='Search costumes']", "witch")
    page.wait_for_timeout(1800)
    page.fill("input[placeholder*='Search costumes']", "")
    page.wait_for_timeout(1200)
    # open lightbox
    page.click("main img >> nth=1")
    page.wait_for_timeout(2500)
    page.keyboard.press("Escape")
    page.wait_for_timeout(1000)
    # scroll to spotlight + top costumes
    page.evaluate("window.scrollTo({top: 1400, behavior: 'smooth'})")
    page.wait_for_timeout(2500)
    page.evaluate("window.scrollTo({top: 2600, behavior: 'smooth'})")
    page.wait_for_timeout(2500)
    # guest book
    page.evaluate("window.scrollTo({top: 3400, behavior: 'smooth'})")
    page.wait_for_timeout(1500)
    try:
        page.fill("input[placeholder='Your name']", "Count Demo")
        page.fill("input[placeholder*='message from beyond']", "What a hauntingly good night!")
        page.click("text=Sign the book")
        page.wait_for_timeout(2000)
    except Exception as e:
        print("guestbook step:", e)
    # easter egg: click the moon 3 times
    page.evaluate("window.scrollTo({top: 0, behavior: 'smooth'})")
    page.wait_for_timeout(1200)
    try:
        moon = page.locator("button[aria-label='The moon. It watches you.']")
        for _ in range(3):
            moon.click()
            page.wait_for_timeout(500)
        page.wait_for_timeout(3500)
    except Exception as e:
        print("moon step:", e)
    ctx.close()
    browser.close()
print("done")
