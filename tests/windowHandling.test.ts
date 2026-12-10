import{chromium, Browser, BrowserContext, Page} from 'playwright';
import test, { expect } from 'playwright/test';

test.describe('Window Handling Tests', () => {

    let browser : Browser;
    let context : BrowserContext;
    let page : Page;
    test.beforeAll(async () => {
         browser = await chromium.launch({ headless: false });
         context = await browser.newContext();
         page = await context.newPage();
        await page.goto('https://letcode.in/window');
    });

    test('should open a new tab and verify the title', async () => {    
        const newTabButton = await page.$('#home');
        const [newTab] = await Promise.all([
            context.waitForEvent('page'),
            newTabButton?.click()
        ]);
        await newTab.waitForLoadState();
        const newTabTitle = await newTab.title();
        console.log("New Tab Title: " + newTabTitle);
        expect(newTabTitle).toBe('Workspace | LetCode with Koushik');
        await page.bringToFront();
        const newTabUrl = await newTabButton?.textContent();
        console.log("New Tab URL: " + newTabUrl);
        // await newTab.close();
    });

    test('should open a new window and verify the title', async () => {
        const newWindowButton = await page.$('#multi');
        const [newWindow] = await Promise.all([
            context.waitForEvent('page'),
            newWindowButton?.click()
        ]);
        await newWindow.waitForLoadState();
        const allwindows = page.context().pages();
        console.log("Total number of windows: " + allwindows.length);
        for (const window of allwindows) {
            const title = await window.title();
            console.log("Window Title: " + title);
        }

        allwindows[1].bringToFront();
        const alertButton = await allwindows[1].$('#accept');
        allwindows[1].once('dialog',  async (dialog) => {
            console.log("Alert text is: " + dialog.message());
           // expect(dialog.message()).toBe('I am an alert box!');
            await page.waitForTimeout(2000);
             dialog.accept();
        });
        await alertButton?.click();
        await page.waitForTimeout(2000);
    });

    test.afterAll(async () => {
        await page.close();
        await context.close();
        await browser.close();  
    })  

})