import{Browser, BrowserContext, chromium, expect, firefox, Page, test} from '@playwright/test';

test.describe('Launch Browser Tests', async () => {

    let browser:Browser;
    let context: BrowserContext;
    let page: Page;

    test('should launch the browser and open a new page', async () => {

           browser = await firefox.launch({
                     headless: false,

             });
     context = await browser.newContext({
        recordVideo: {dir: 'videos/'}
     }); // Enable video recording
     page = await context.newPage();
        // Navigate to a sample website
        await page.goto('https://letcode.in/');
        // Check if the page title is correct
        const title = await page.title();
        expect(title).toBe('LetCode with Koushik | Software Test Automation Hub');

     browser.close();
    });

    test('should check if the page contains specific text', async () => {
          browser = await firefox.launch({
        headless: false
    });
     context = await browser.newContext({
        recordVideo: {dir: 'videos/'}
     }); // Enable video recording
     page = await context.newPage();
        // Navigate to a sample website
        await page.goto('https://letcode.in/');
        // Check if the page contains specific text

        page.locator('#testing').click();
        let content = await page.locator('//*[@id="main-content"]/div/div[2]/section/div/div/div[1]/div/div/span').textContent();
        console.log('Content:', content);
        expect(content).toContain('POM');

        page.frameLocator('iframe[src="google_esfr"]').locator('//*[@id="dismiss-button-element"]/div').click();
       
        browser.close();
    });

    

})
