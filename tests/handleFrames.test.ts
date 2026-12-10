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
        await page.goto('https://letcode.in/frame');
    });

    test('should handle frames and verify content', async () => {
        const frameElement =  page.frame({name: 'firstFr'});
        await frameElement?.fill("input[name='fname']", 'karthikeyan');
        await frameElement?.fill("input[name='lname']", 'prema');

        const childFrames =frameElement?.childFrames();
        console.log("Number of child frames: " + childFrames?.length);
        await childFrames?.[0].fill("input[name='email']", 'karthikeyan.prema@example.com');
        await page.waitForTimeout(2000);

        // await frameElement?.fill("input[name='lname']", 'subramanian');
        // await page.waitForTimeout(2000);

        const parentFrame = childFrames?.[0].parentFrame();
        await parentFrame?.fill("input[name='lname']", 'subramanian');
        await page.waitForTimeout(2000);
    });

    test.afterAll(async () => {
        await page.close();
        await context.close();
        await browser.close();  
    })  

    
})  