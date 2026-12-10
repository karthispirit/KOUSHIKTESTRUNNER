import {chromium} from 'playwright';
import test, { Browser, BrowserContext, expect, Page } from 'playwright/test';


test.describe('Input Field Tests', () => {

    let browser : Browser;
    let context : BrowserContext;
    let page : Page;

    test.beforeAll(async () => {
         browser = await chromium.launch({ headless: false });
         context = await browser.newContext();
         page = await context.newPage();
        await page.goto('https://letcode.in/edit');
    });

    test('should fill input field and verify value', async () => {
        const inputField = await page.$('#fullName');
        await inputField?.fill('John Doe');
        const value = await inputField?.inputValue();
        expect(value).toBe('John Doe');
        
    }    );

    test('should append text to input field and verify value', async () => {
        const inputField = await page.$('#join');
        await inputField?.focus();
        await page.keyboard.press("End");
        await inputField?.type(" Human");
    });

    test('get value from input field and verify it', async () => {
        const inputField = await page.$('#getMe');
        
    });

    test('should clear input field and verify value', async () => {
        const inputField = await page.$('#clearMe');
        await inputField?.fill('');
        const value = await inputField?.inputValue();
        expect(value).toBe('');
    });

    test('should disable input field and verify it is disabled', async () => {
        const inputField = await page.$('#noEdit');
        const isDisabled = await inputField?.isDisabled();
        expect(isDisabled).toBe(true);
    });

    test.afterAll(async () => {
        await page.waitForTimeout(5000);
        await page.close();
        await context.close();
        await browser.close();

    })
})