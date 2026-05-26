import {expect, Page, test} from  '@playwright/test';



test.describe('My LetCode Tests', () => {  

    let page : Page;

    test.beforeAll(async ({browser}) => {
    page = await browser.newPage();
    await page.goto('https://letcode.in/');
    });


    test('open My letcode and verify title', async ({page}) => {
        const title = await page.title();
        expect(title).toBe('LetCode with Koushik1');

    });

    test('open My letcode and verify url', async ({page}) => {
        await page.goto('https://letcode.in/');   
        const url = await page.url();
        expect(url).toBe('https://letcode.in/');
});

});

