import{chromium} from 'playwright';
import test, { Browser, BrowserContext, expect, Page } from 'playwright/test';

test.describe('Input Field Tests', () => {

    let browser : Browser;
    let context : BrowserContext;
    let page : Page;
    test.beforeAll(async () => {
         browser = await chromium.launch({ headless: false });
         context = await browser.newContext();
         page = await context.newPage();
        await page.goto('https://letcode.in/alert');
    });

    test('should handle alert and verify text', async () => {
        const alertButton = await page.$('#accept');
        page.once('dialog',  async (dialog) => {
            console.log("Alert text is: " + dialog.message());
           // expect(dialog.message()).toBe('I am an alert box!');
            await page.waitForTimeout(2000);
             dialog.accept();
        });
        await alertButton?.click();
    });

        test('should handle prompt and verify text', async () => {
        const promptButton = await page.$('#prompt');   
        page.once('dialog',  async (dialog1) => {
            // expect(dialog.message()).toBe('Please enter your name:');
            console.log("Prompt text is: " + dialog1.message());
            console.log("Prompt default value is: " + dialog1.defaultValue());
            console.log("Prompt type is: " + dialog1.type());
             await page.waitForTimeout(2000);
             dialog1.accept('John Doe');
        });
        await promptButton?.click();
    });

    test('should handle confirm and verify text', async () => {
        const confirmButton = await page.$('#confirm');
        page.once('dialog',  async (dialog2) => {
            // console.log("Confirm text is: " + dialog2.message());        
           // expect(dialog.message()).toBe('Press a button!');
            await page.waitForTimeout(2000);
            dialog2.accept();
        });
        await confirmButton?.click();
    }); 



    test.afterAll(async () => {
        await page.waitForTimeout(5000);
        await page.close();
        await context.close();
        await browser.close();  
    })
} )