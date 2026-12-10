import test, { Browser, BrowserContext, chromium, expect, Page } from "playwright/test";
import Env from "../Utils/Env";
import InputFieldPage from "../Pages/InputFieldPage";
import HeaderPage  from "../Pages/HeaderPage";  
import * as data from "../data/datas.json"

test.describe('test input field',()=>{

    let browser : Browser;
    let context : BrowserContext;
    let page : Page;

    let inputField : InputFieldPage
    let header : HeaderPage
  
      test.beforeAll(async () => {
           browser = await chromium.launch({ headless: false });
           context = await browser.newContext();
           page = await context.newPage();
           await page.goto(Env.url);
           header = new HeaderPage(page);
           inputField = new InputFieldPage(page)              
      });
      
      test('should fill input field and verify value', async () => {
           const value =  await inputField.fillInputFieldValue(data.fill)
         // expect(value).toBe('karthi'); 
        });
    
        test('should append text to input field and verify value', async () => {
            await inputField.appendInputValue(data.append)
        });
    
        // test('should run fill and append in same testcase',async ()=>{
        //     await inputField.fillAndAppendValue(data.fill,data.append)
        // })
     test.afterAll(async () => {
            await page.waitForTimeout(5000);
            await page.close();
            await context.close();
            await browser.close();
    
        })
    
})