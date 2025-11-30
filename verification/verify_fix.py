from playwright.sync_api import sync_playwright

def verify_fix():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        try:
            page.goto("http://localhost:8000")

            # Skip initial modals
            page.wait_for_selector(".modal-content")
            page.get_by_text("Okudum, Anladım").click()

            # Jump straight to assessment page (Page 9 = index 9, displayed as 10th page usually, let's use JS to jump)
            # state.currentPage = 9; renderPage(9);
            page.evaluate("renderPage(9)")

            # Verify we are on assessment page
            page.wait_for_selector("text=Ünite Sonu Değerlendirmesi")
            print("Jumped to assessment page.")

            # Click the assessment button in the modal (should appear automatically)
            page.wait_for_selector(".score-btn")

            # Submit Low Score (1)
            page.locator(".score-btn").first.click() # Click '1'

            # Handle the alert
            page.on("dialog", lambda dialog: dialog.accept())

            # Wait for redirect to page 2 (index 2)
            page.wait_for_timeout(2500)

            # Check content for Chapter 1 Intro (Page 2)
            content_text = page.locator("#reader-content").inner_text()
            if "Bölüm 1: Yapay Zeka Nedir?" in content_text:
                print("Successfully redirected to start of unit.")
            else:
                print(f"Failed redirect. Content: {content_text[:50]}...")

            # Now try to go Next (to Page 3) - THIS WAS THE BUG
            page.click("#next-btn")
            page.wait_for_timeout(500)

            content_text_next = page.locator("#reader-content").inner_text()
            if "YZ Tarihçesi" in content_text_next:
                print("Successfully navigated to next page after failure (Bug Fixed).")
            else:
                 print(f"Failed navigation. Still on: {content_text_next[:50]}...")

        except Exception as e:
            print(f"Error: {e}")
        finally:
            browser.close()

if __name__ == "__main__":
    verify_fix()
