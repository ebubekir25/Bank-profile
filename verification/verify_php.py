from playwright.sync_api import sync_playwright

def verify_php_app():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        try:
            # Navigate to the PHP server
            page.goto("http://localhost:8000")

            # 1. Verify Title and Initial Modal
            print(f"Page Title: {page.title()}")
            page.wait_for_selector("#modal-overlay", timeout=5000)
            page.screenshot(path="verification/php_1_initial.png")
            print("Screenshot 1: Initial load with Agreement Modal.")

            # 2. Interact with Agreement
            page.get_by_text("Okudum, Anladım").click()
            page.wait_for_timeout(500)
            page.screenshot(path="verification/php_2_cover.png")
            print("Screenshot 2: Cover Page after agreement.")

            # 3. Test Navigation
            page.get_by_text("Sonraki").click()
            page.wait_for_timeout(500) # Wait for TOC popup
            page.screenshot(path="verification/php_3_toc.png")
            print("Screenshot 3: TOC Modal.")

            page.get_by_text("Başla").click() # Close TOC modal

            # 4. Test Chatbot
            page.get_by_placeholder("Bir soru sorun...").fill("özet")
            page.click("#send-btn")
            page.wait_for_timeout(1500) # Wait for bot response
            page.screenshot(path="verification/php_4_chat.png")
            print("Screenshot 4: Chatbot interaction.")

        except Exception as e:
            print(f"Error: {e}")
        finally:
            browser.close()

if __name__ == "__main__":
    verify_php_app()
