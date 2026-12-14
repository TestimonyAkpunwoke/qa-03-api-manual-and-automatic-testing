from playwright.sync_api import sync_playwright


def test_page_heading():
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()

        page.set_content("<h1>Hello, Playwright!</h1>")

        heading = page.locator("h1").inner_text()

        assert heading == "Hello, Playwright!"

        browser.close()
