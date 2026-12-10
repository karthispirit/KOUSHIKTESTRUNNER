import { Browser, BrowserContext, chromium, Page, test } from '@playwright/test';


test.describe('Drag and Drop Test', () => {

    let browser : Browser;
    let context : BrowserContext;
    let page : Page;

    test.beforeAll(async () => {
         browser = await chromium.launch({ headless: false });
         context = await browser.newContext();
         page = await context.newPage();
        await page.goto('https://jqueryui.com/droppable/');
    });
    test('should perform drag and drop', async () => {
        const frame = page.frameLocator('.demo-frame');
        const source =   frame.locator('#draggable');
        const target =   frame.locator('#droppable');

        if(source && target) {
            const sourceBox = await source.boundingBox();
            const targetBox = await target.boundingBox();
            if (sourceBox && targetBox) {
                await page.mouse.move(sourceBox.x , sourceBox.y );
               // await page.mouse.move(sourceBox.x + sourceBox.width / 2, sourceBox.y + sourceBox.height / 2);
                await page.mouse.down();
                await page.mouse.move(targetBox.x , targetBox.y );
              //  await page.mouse.move(targetBox.x + targetBox.width / 2, targetBox.y + targetBox.height / 2);
                await page.mouse.up();
            }
        }

    });

    test.afterAll(async () => {
        await page.waitForTimeout(5000);
        await page.close();
        await context.close();
        await browser.close();
    }); 

})
