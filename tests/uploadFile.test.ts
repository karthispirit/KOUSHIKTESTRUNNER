import test, { chromium } from "playwright/test";



const file1 = './files/test1.txt';
const file2 = './files/test2.txt';
//test.describe("File Upload Test", () => {
    test("should upload a file successfully", async () => {
        const browser = await chromium.launch({ headless: false });  
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto("https://the-internet.herokuapp.com/upload");
        page.on("filechooser", async (fileChooser) => {
            await fileChooser.setFiles([file1, file2]);
        })
        await page.click('//div[@id="drag-drop-upload"]', { force: true }  );

        await page.waitForTimeout(5000);
        await browser.close();
    }
    );

    test("should upload a file successfully using setInputFiles", async () => {
        const browser = await chromium.launch({ headless: false });  
        const context = await browser.newContext(); 
        const page = await context.newPage();
        await page.goto("https://www.sendgb.com/");

        // const text = await page.locator('//div[normalize-space(text())="Add File(s)"]').textContent();

        // console.log("Text is: " + text);
        // await page.setInputFiles('(//input[@type="file"])[1]', [  file1, file2]  );
        // //await page.click('//input[@id="file-submit"]');

        page.on("filechooser", async (fileChooser) => {
            await fileChooser.setFiles([file1, file2]);
        })
        await page.click('//*[@id="upload-widget"]/div[2]/div/div[1]/div[1]/div[1]/button[1]', { force: true }  );    
        await page.waitForTimeout(5000);
        await browser.close();
    }   );

  
    


