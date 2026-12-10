import { test, expect, chromium, Browser, BrowserContext, Page } from '@playwright/test';

test.describe('Dropdown Tests', () => {

    let browser : Browser;  
    let context : BrowserContext;
    let page : Page;
    test.beforeAll(async () => {
         browser = await chromium.launch({ headless: false });
         context = await browser.newContext();
         page = await context.newPage();
        await page.goto('https://letcode.in/dropdowns');
    });

    test('should select an option from the dropdown and verify selection', async () => {
        //const dropdown = await page.$('#fruits');
        //const dropdown = await page.locator('#fruits');
        //const dropdown =  page.getByLabel('Select the apple using visible text');
        const dropdown = await page.getByRole('combobox', { name: 'Select the apple using visible text' });
        await dropdown?.selectOption('2');
        const selectedValue = await dropdown?.inputValue();
        expect(selectedValue).toBe('2');
        
    });

    test('should select multiple options from the multi-select dropdown and verify selection', async () => {
        const multiSelectDropdown = await page.$('#superheros');
        await multiSelectDropdown?.selectOption([{ index: 3 }, { label: 'Aquaman' }]);
        const selectedValues = await multiSelectDropdown?.evaluate((element) => {
           return Array.from((element as HTMLSelectElement).selectedOptions).map(option => option.text);
       });
       expect(selectedValues).toEqual(['Aquaman', 'Batman']);
    });

    test('print the selected values', async () => {
       const selectedValue = await page.$eval<string, HTMLSelectElement>('#country', ele  => ele.value);
       console.log(selectedValue);
    });
    
    test('should print all options from the dropdown', async () => {
        const dropdown = await page.$$('#lang option');   
        console.log(dropdown.length);
    });

    test.afterAll(async () => {
        //await page.waitForTimeout(2000);
        await page.close();
        await context.close();
        await browser.close();  
    })
})