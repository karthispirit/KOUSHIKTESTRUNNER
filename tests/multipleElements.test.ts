import { chromium, test, expect, Page, Browser, BrowserContext } from '@playwright/test';

test.describe('Multiple Elements Test', () => {

        let browser: Browser;
        let context: BrowserContext;
        let page: Page;

        test.beforeAll(async () => {
            browser = await chromium.launch();
            context = await browser.newContext();
            page = await context.newPage();
            await page.goto('https://letcode.in/elements');
        });

        test('should enter the repo name', async () => {
            const element = await page.$('input[name="username"]');
            element?.screenshot({ path: 'screenshots/usernameInput.png' });
            await element?.fill("ortonikc");
            await element?.press("Enter");
            await page.waitForTimeout(2000);
        
        });

        test('should find the repo names', async () => {
            //await page.waitForSelector('h4 a');
            const repos = await page.$$('h4 a');
            console.log("Number of repo names: " + repos.length);

            for (const repo of repos) {
                const repoName = await repo.textContent();
                console.log("Repo Name: " + repoName);
            }   

            const allUrls = await Promise.all(repos.map(async (repo) => {
                return await repo.innerText();
            }));

            console.log("All Repo URLs: " + allUrls.join(", "));
        }); 

        test.afterEach(async () => {
            await page.screenshot({ path: 'screenshots/multipleElementsTest.png'});
        });

        test.afterAll(async () => {
            await page.close();
            await browser.close();
            await context.close();

            });
        })