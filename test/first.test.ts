import {expect, Page, test} from  '@playwright/test';



test.describe('LetCode Tests', () => {  

    let page : Page;

    test.beforeAll(async ({browser}) => {
        page = await browser.newPage();
        await page.goto('https://letcode.in/');
    });


    test('open letcode and verify title', async () => {
        const title = await page.title();
        expect(title).toBe('LetCode with Koushik1');

    });

    test('open letcode and verify url', async () => {

        const url =  page.url();
        expect(url).toBe('https://letcode.in/');
});

});

