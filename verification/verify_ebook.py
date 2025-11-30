from playwright.sync_api import sync_playwright

def verify_app():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        try:
            # Navigate to the app (assuming Vite default port 5173)
            page.goto("http://localhost:5173")

            # Wait for the Agreement Modal to appear
            page.wait_for_selector(".modal-content", timeout=10000)

            # Take a screenshot of the initial state (Agreement Modal)
            page.screenshot(path="verification/1_agreement_modal.png")
            print("Screenshot 1: Agreement Modal captured.")

            # Click the agreement button
            page.get_by_text("Okudum, Anladım ve Kabul Ediyorum").click()

            # Wait for content to update (Cover page or first page)
            page.wait_for_timeout(1000)
            page.screenshot(path="verification/2_cover_page.png")
            print("Screenshot 2: Cover Page captured.")

            # Click next to go to TOC
            page.get_by_text("Sonraki").click()
            page.wait_for_timeout(1000) # Wait for popup
            page.screenshot(path="verification/3_toc_modal.png")
            print("Screenshot 3: TOC Modal captured.")

            # Close TOC modal
            page.get_by_text("Devam Et").click()
            page.wait_for_timeout(500)
            page.screenshot(path="verification/4_toc_page.png")
            print("Screenshot 4: TOC Page captured.")

            # Test Sidebar toggle
            page.locator(".sidebar").wait_for(state="visible") # Initially visible based on code? No, state init is true.
            page.screenshot(path="verification/5_sidebar_visible.png")

        except Exception as e:
            print(f"Error: {e}")
        finally:
            browser.close()

if __name__ == "__main__":
    verify_app()
