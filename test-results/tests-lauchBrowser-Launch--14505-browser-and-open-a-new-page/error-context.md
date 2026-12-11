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
          - paragraph [ref=e35]:
            - text: The ultimate playground for QA automation engineers. Practice Selenium, Playwright, and Cypress with stable POM selectors, interactive sandboxes, and zero placeholders.
            - link "Source Robotics" [ref=e36] [cursor=pointer]:
              - img [ref=e38]
              - text: Source Robotics
          - generic [ref=e40]:
            - link "Start Practicing" [ref=e41] [cursor=pointer]:
              - /url: /test
              - img [ref=e42]
              - text: Start Practicing
            - link "Explore Free Courses" [ref=e44] [cursor=pointer]:
              - /url: /courses
              - img [ref=e45]
              - text: Explore Free Courses
          - generic [ref=e48]:
            - generic [ref=e49]:
              - paragraph [ref=e50]: 21+
              - paragraph [ref=e51]: Practice Labs
            - generic [ref=e52]:
              - paragraph [ref=e53]: 17+
              - paragraph [ref=e54]: Free Courses
            - generic [ref=e55]:
              - paragraph [ref=e56]: "38"
              - paragraph [ref=e57]: Active Routes
            - generic [ref=e58]:
              - paragraph [ref=e59]: 100k
              - paragraph [ref=e60]: Target Subs
        - generic [ref=e62]:
          - generic [ref=e68]: letcode-terminal
          - generic [ref=e69]:
            - generic [ref=e70]:
              - generic [ref=e71]: $ npx playletcode run
              - button "" [ref=e72] [cursor=pointer]:
                - generic [ref=e73]: 
            - paragraph [ref=e75]: "\"When my wife told me to stop impersonating a flamingo, I had to put my foot down.\""
            - generic [ref=e76]: "// Goal: Once Koushik hits 100k YouTube subscribers, this platform goes ad-free."
        - generic [ref=e78]:
          - generic [ref=e79]:
            - heading "Structured Learning Paths" [level=2] [ref=e80]
            - paragraph [ref=e81]: Production-quality training grounds — no placeholders, no shortcuts.
          - generic [ref=e82]:
            - generic [ref=e83]:
              - generic [ref=e85]:
                - img [ref=e87]
                - heading "Interactive Practice Workspace" [level=3] [ref=e89]
                - paragraph [ref=e90]: 21 compliance sandboxes covering Shadow DOM, alerts, nested iframes, waits, table sorting, and draggable targets — all with stable POM selectors.
              - link "Enter Workspace" [ref=e92] [cursor=pointer]:
                - /url: /test
                - text: Enter Workspace
                - img [ref=e93]
            - generic [ref=e95]:
              - generic [ref=e97]:
                - img [ref=e99]
                - heading "Free Automation Courses" [level=3] [ref=e102]
                - paragraph [ref=e103]:
                  - text: Video series on Playwright TypeScript, Selenium Webdriver, API Testing, Cucumber, LetXPath extension, and mobile testing.
                  - link "Try Dev Tools" [ref=e104] [cursor=pointer]:
                    - img [ref=e106]
                    - text: Try Dev Tools
              - link "View Courses" [ref=e109] [cursor=pointer]:
                - /url: /courses
                - text: View Courses
                - img [ref=e110]
            - generic [ref=e112]:
              - generic [ref=e114]:
                - img [ref=e116]
                - heading "Grooming & Quiz Sandboxes" [level=3] [ref=e126]
                - paragraph [ref=e127]: Crack automation interviews with 7-part playlists. Test your knowledge with the live, persistent Playwright Quiz application.
              - generic [ref=e128]:
                - link "Take Quiz" [ref=e129] [cursor=pointer]:
                  - /url: /pw-quiz
                  - text: Take Quiz
                  - img [ref=e130]
                - generic [ref=e132]: "|"
                - link "Interview Prep" [ref=e133] [cursor=pointer]:
                  - /url: /interview
            - generic [ref=e134]:
              - generic [ref=e136]:
                - img [ref=e138]
                - heading "Resume Builder" [level=3] [ref=e141]:
                  - link "Resume" [ref=e142] [cursor=pointer]:
                    - /url: "#"
                    - img [ref=e143]
                    - text: Resume
                  - text: Builder
                - paragraph [ref=e145]:
                  - text: Create a QA/SDET
                  - link "resume" [ref=e146] [cursor=pointer]:
                    - /url: "#"
                    - img [ref=e147]
                    - text: resume
                  - text: with guided prompts, live templates, themes, local drafts, and print-ready PDF download.
              - link "Build Resume" [ref=e150] [cursor=pointer]:
                - /url: /resume-builder
                - text: Build Resume
                - img [ref=e151]
            - generic [ref=e153]:
              - generic [ref=e155]:
                - img [ref=e157]
                - heading "Open Source Projects" [level=3] [ref=e167]
                - paragraph [ref=e168]:
                  - text: Learn npm development by building Ortoni Report, LetXPath Chrome extension selector finder, and Playwright Runner extensions.
                  - link "Try Dev Tools" [ref=e169] [cursor=pointer]:
                    - img [ref=e171]
                    - text: Try Dev Tools
              - generic [ref=e173]:
                - link "Ortoni Report" [ref=e174] [cursor=pointer]:
                  - /url: /product/ortoni-report
                  - text: Ortoni Report
                  - img [ref=e175]
                - generic [ref=e177]: •
                - link "LetXPath" [ref=e178] [cursor=pointer]:
                  - /url: /product/letxpath
                - generic [ref=e179]: •
                - link "PW Runner" [ref=e180] [cursor=pointer]:
                  - /url: /product/playwright-runner
        - generic [ref=e184]:
          - generic [ref=e185]:
            - generic [ref=e186]:
              - img [ref=e188]
              - heading "Support Our YouTube Channel" [level=2] [ref=e191]
            - paragraph [ref=e192]:
              - text: Get advanced test automation guides, framework tutorials, and free live streams. Help us reach our
              - strong [ref=e193]: 100k subscribers
              - text: goal to keep this workspace completely ad-free!
              - link "Source Robotics" [ref=e194] [cursor=pointer]:
                - img [ref=e196]
                - text: Source Robotics
            - generic [ref=e198]:
              - generic [ref=e199]:
                - generic [ref=e200]: Progress to 100k Goal
                - generic [ref=e201]: 43.3%
              - generic [ref=e204]:
                - generic [ref=e205]: 43,300+ Subs
                - generic [ref=e206]: 100,000 Subs
          - generic [ref=e207]:
            - link "🍕 Buy me a Pizza" [ref=e208] [cursor=pointer]:
              - /url: https://buymeacoffee.com/letcode
            - iframe [ref=e212]:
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
        - insertion [ref=e217]
    - contentinfo [ref=e218]:
      - generic [ref=e219]:
        - paragraph [ref=e220]:
          - text: © 2026 LetCode ·
          - link "Koushik Chatterjee" [ref=e221] [cursor=pointer]:
            - /url: https://www.linkedin.com/in/ortoni/
          - text: "&"
          - link "Bollineni Yaswanth" [ref=e222] [cursor=pointer]:
            - /url: https://www.linkedin.com/in/bollineni-lakshmi-yaswanth-14472a199
        - generic [ref=e223]:
          - link "GitHub" [ref=e224] [cursor=pointer]:
            - /url: https://github.com/ortoniKC
            - img [ref=e225]
          - link "YouTube" [ref=e228] [cursor=pointer]:
            - /url: https://www.youtube.com/@letcode
            - img [ref=e229]
          - link "LinkedIn" [ref=e232] [cursor=pointer]:
            - /url: https://www.linkedin.com/in/ortoni/
            - img [ref=e233]
          - link "Contact" [ref=e238] [cursor=pointer]:
            - /url: /contact
          - link "🍕 Support" [ref=e239] [cursor=pointer]:
            - /url: https://buymeacoffee.com/letcode
  - iframe [ref=e240]:
    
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