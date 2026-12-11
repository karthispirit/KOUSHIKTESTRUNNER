# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests\lauchBrowser.test.ts >> Launch Browser Tests >> should launch the browser and open a new page
- Location: tests\lauchBrowser.test.ts:9:9

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "LetCode with Koushik | Software Test Automation Hub1"
Received: "LetCode with Koushik | Software Test Automation Hub"
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e3]:
    - navigation "main navigation" [ref=e4]:
      - generic [ref=e5]:
        - link "LetCode Home" [ref=e6] [cursor=pointer]:
          - /url: /
          - img "LetCode" [ref=e7]
        - generic [ref=e8]:
          - link "Work-Space" [ref=e9] [cursor=pointer]:
            - /url: /test
          - generic [ref=e10]:
            - button "Products" [ref=e11] [cursor=pointer]:
              - text: Products
              - img [ref=e12]
            - generic:
              - link "Ortoni Report":
                - /url: /product/ortoni-report
              - link "LetXPath":
                - /url: /product/letxpath
              - link "Playwright Runner":
                - /url: /product/playwright-runner
          - generic [ref=e15]:
            - button "Grooming" [ref=e16] [cursor=pointer]:
              - text: Grooming
              - img [ref=e17]
            - generic:
              - link "Test Practice":
                - /url: /test-practice
              - link "Interview Q & A":
                - /url: /interview
              - link "Playwright Quiz":
                - /url: /pw-quiz
              - link "Resume Builder":
                - /url: /resume-builder
          - link "Courses" [ref=e20] [cursor=pointer]:
            - /url: /courses
          - link "Contact" [ref=e21] [cursor=pointer]:
            - /url: /contact
        - button "Switch to dark mode" [ref=e23] [cursor=pointer]:
          - img [ref=e24]
    - main [ref=e26]:
      - generic [ref=e27]:
        - generic [ref=e29]:
          - generic [ref=e33]: New! Playwright Quiz Sandbox Ready
          - heading "Master Test Automation With Interactive Labs" [level=1] [ref=e34]:
            - text: Master Test Automation
            - text: With Interactive Labs
          - paragraph [ref=e35]: The ultimate playground for QA automation engineers. Practice Selenium, Playwright, and Cypress with stable POM selectors, interactive sandboxes, and zero placeholders.
          - generic [ref=e36]:
            - link "Start Practicing" [ref=e37] [cursor=pointer]:
              - /url: /test
              - img [ref=e38]
              - text: Start Practicing
            - link "Explore Free Courses" [ref=e40] [cursor=pointer]:
              - /url: /courses
              - img [ref=e41]
              - text: Explore Free Courses
          - generic [ref=e44]:
            - generic [ref=e45]:
              - paragraph [ref=e46]: 21+
              - paragraph [ref=e47]: Practice Labs
            - generic [ref=e48]:
              - paragraph [ref=e49]: 17+
              - paragraph [ref=e50]: Free Courses
            - generic [ref=e51]:
              - paragraph [ref=e52]: "38"
              - paragraph [ref=e53]: Active Routes
            - generic [ref=e54]:
              - paragraph [ref=e55]: 100k
              - paragraph [ref=e56]: Target Subs
        - generic [ref=e58]:
          - generic [ref=e64]: letcode-terminal
          - generic [ref=e65]:
            - generic [ref=e66]:
              - generic [ref=e67]: $ npx playletcode run
              - button "" [ref=e68] [cursor=pointer]:
                - generic [ref=e69]: 
            - paragraph [ref=e71]: "\"Have you heard about the owl sanctuary job opening? It’s all night shifts but they’re all a hoot over there.\""
            - generic [ref=e72]: "// Goal: Once Koushik hits 100k YouTube subscribers, this platform goes ad-free."
        - generic [ref=e74]:
          - generic [ref=e75]:
            - heading "Structured Learning Paths" [level=2] [ref=e76]
            - paragraph [ref=e77]: Production-quality training grounds — no placeholders, no shortcuts.
          - generic [ref=e78]:
            - generic [ref=e79]:
              - generic [ref=e81]:
                - img [ref=e83]
                - heading "Interactive Practice Workspace" [level=3] [ref=e85]
                - paragraph [ref=e86]: 21 compliance sandboxes covering Shadow DOM, alerts, nested iframes, waits, table sorting, and draggable targets — all with stable POM selectors.
              - link "Enter Workspace" [ref=e88] [cursor=pointer]:
                - /url: /test
                - text: Enter Workspace
                - img [ref=e89]
            - generic [ref=e91]:
              - generic [ref=e93]:
                - img [ref=e95]
                - heading "Free Automation Courses" [level=3] [ref=e98]
                - paragraph [ref=e99]: Video series on Playwright TypeScript, Selenium Webdriver, API Testing, Cucumber, LetXPath extension, and mobile testing.
              - link "View Courses" [ref=e101] [cursor=pointer]:
                - /url: /courses
                - text: View Courses
                - img [ref=e102]
            - generic [ref=e104]:
              - generic [ref=e106]:
                - img [ref=e108]
                - heading "Grooming & Quiz Sandboxes" [level=3] [ref=e118]
                - paragraph [ref=e119]: Crack automation interviews with 7-part playlists. Test your knowledge with the live, persistent Playwright Quiz application.
              - generic [ref=e120]:
                - link "Take Quiz" [ref=e121] [cursor=pointer]:
                  - /url: /pw-quiz
                  - text: Take Quiz
                  - img [ref=e122]
                - generic [ref=e124]: "|"
                - link "Interview Prep" [ref=e125] [cursor=pointer]:
                  - /url: /interview
            - generic [ref=e126]:
              - generic [ref=e128]:
                - img [ref=e130]
                - heading "Resume Builder" [level=3] [ref=e133]
                - paragraph [ref=e134]: Create a QA/SDET resume with guided prompts, live templates, themes, local drafts, and print-ready PDF download.
              - link "Build Resume" [ref=e136] [cursor=pointer]:
                - /url: /resume-builder
                - text: Build Resume
                - img [ref=e137]
            - generic [ref=e139]:
              - generic [ref=e141]:
                - img [ref=e143]
                - heading "Open Source Projects" [level=3] [ref=e153]
                - paragraph [ref=e154]: Learn npm development by building Ortoni Report, LetXPath Chrome extension selector finder, and Playwright Runner extensions.
              - generic [ref=e155]:
                - link "Ortoni Report" [ref=e156] [cursor=pointer]:
                  - /url: /product/ortoni-report
                  - text: Ortoni Report
                  - img [ref=e157]
                - generic [ref=e159]: •
                - link "LetXPath" [ref=e160] [cursor=pointer]:
                  - /url: /product/letxpath
                - generic [ref=e161]: •
                - link "PW Runner" [ref=e162] [cursor=pointer]:
                  - /url: /product/playwright-runner
        - generic [ref=e166]:
          - generic [ref=e167]:
            - generic [ref=e168]:
              - img [ref=e170]
              - heading "Support Our YouTube Channel" [level=2] [ref=e173]
            - paragraph [ref=e174]:
              - text: Get advanced test automation guides, framework tutorials, and free live streams. Help us reach our
              - strong [ref=e175]: 100k subscribers
              - text: goal to keep this workspace completely ad-free!
            - generic [ref=e176]:
              - generic [ref=e177]:
                - generic [ref=e178]: Progress to 100k Goal
                - generic [ref=e179]: 43.3%
              - generic [ref=e182]:
                - generic [ref=e183]: 43,300+ Subs
                - generic [ref=e184]: 100,000 Subs
          - generic [ref=e185]:
            - link "🍕 Buy me a Pizza" [ref=e186] [cursor=pointer]:
              - /url: https://buymeacoffee.com/letcode
            - iframe [ref=e190]:
              - generic [ref=f1e2]:
                - link:
                  - /url: /channel/UCNcnqL0P17hISKlOxTjkJ0g
                  - img [ref=f1e6] [cursor=pointer]
                - link "LetCode with Koushik" [ref=f1e7] [cursor=pointer]:
                  - /url: /channel/UCNcnqL0P17hISKlOxTjkJ0g
                - generic [ref=f1e8]:
                  - button "YouTube" [ref=f1e9] [cursor=pointer]:
                    - generic "YouTube" [ref=f1e11]
                  - button "44K" [ref=f1e12]
        - insertion [ref=e195]
    - contentinfo [ref=e196]:
      - generic [ref=e197]:
        - paragraph [ref=e198]:
          - text: © 2026 LetCode ·
          - link "Koushik Chatterjee" [ref=e199] [cursor=pointer]:
            - /url: https://www.linkedin.com/in/ortoni/
          - text: "&"
          - link "Bollineni Yaswanth" [ref=e200] [cursor=pointer]:
            - /url: https://www.linkedin.com/in/bollineni-lakshmi-yaswanth-14472a199
        - generic [ref=e201]:
          - link "GitHub" [ref=e202] [cursor=pointer]:
            - /url: https://github.com/ortoniKC
            - img [ref=e203]
          - link "YouTube" [ref=e206] [cursor=pointer]:
            - /url: https://www.youtube.com/@letcode
            - img [ref=e207]
          - link "LinkedIn" [ref=e210] [cursor=pointer]:
            - /url: https://www.linkedin.com/in/ortoni/
            - img [ref=e211]
          - link "Contact" [ref=e216] [cursor=pointer]:
            - /url: /contact
          - link "🍕 Support" [ref=e217] [cursor=pointer]:
            - /url: https://buymeacoffee.com/letcode
  - iframe [ref=e218]:
    
```

# Test source

```ts
  1  | import{Browser, BrowserContext, chromium, expect, Page, test} from '@playwright/test';
  2  | 
  3  | test.describe('Launch Browser Tests', async () => {
  4  | 
  5  |     let browser:Browser;
  6  |     let context: BrowserContext;
  7  |     let page: Page;
  8  | 
  9  |     test('should launch the browser and open a new page', async () => {
  10 | 
  11 |            browser = await chromium.launch({
  12 |         headless: false
  13 |     });
  14 |      context = await browser.newContext({
  15 |         recordVideo: {dir: 'videos/'}
  16 |      }); // Enable video recording
  17 |      page = await context.newPage();
  18 |         // Navigate to a sample website
  19 |         await page.goto('https://letcode.in/');
  20 |         // Check if the page title is correct
  21 |         const title = await page.title();
> 22 |         expect(title).toBe('LetCode with Koushik | Software Test Automation Hub1');
     |                       ^ Error: expect(received).toBe(expected) // Object.is equality
  23 | 
  24 |      browser.close();
  25 |     });
  26 | 
  27 |     test('should check if the page contains specific text', async () => {
  28 |           browser = await chromium.launch({
  29 |         headless: false
  30 |     });
  31 |      context = await browser.newContext({
  32 |         recordVideo: {dir: 'videos/'}
  33 |      }); // Enable video recording
  34 |      page = await context.newPage();
  35 |         // Navigate to a sample website
  36 |         await page.goto('https://letcode.in/');
  37 |         // Check if the page contains specific text
  38 | 
  39 |         page.locator('#testing').click();
  40 |         let content = await page.locator('//*[@id="main-content"]/div/div[2]/section/div/div/div[1]/div/div/span').textContent();
  41 |         console.log('Content:', content);
  42 |         expect(content).toContain('POM');
  43 | 
  44 |         page.frameLocator('iframe[src="google_esfr"]').locator('//*[@id="dismiss-button-element"]/div').click();
  45 |        
  46 |         browser.close();
  47 |     });
  48 | 
  49 |     
  50 | 
  51 | })
  52 | 
```