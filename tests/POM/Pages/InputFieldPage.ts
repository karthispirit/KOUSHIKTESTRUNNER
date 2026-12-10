import { Page } from "playwright/test";

export default class InputFieldPage  {

    private page: Page;
    private inputField: any = "#input-field"

    constructor( page: Page) {
        this.page = page;

    }


    fillInputField = async ()=> this.page.$('#fullName');
    // public get fillInputField(){
    //     return this.page.$('#fullName');
    // }

    public get appendInputField(){
        return this.page.$('#join');
    }

    public get readInputField(){
        return this.page.$('#getMe');

    }

    public get clearInputField(){
        return this.page.$('#clearMe');
    }

    public get verifyDisabled(){
        return this.page.$('#noEdit');
    }

    public async fillInputFieldValue(name:any){
        const fillInputFieldValue =await this.fillInputField();
        fillInputFieldValue?.fill(name)
    }

    public async appendInputValue(name:any){
        const appendInputFieldValue = await this.appendInputField;
        appendInputFieldValue?.focus();
        await this.page.keyboard.press("End");
        await appendInputFieldValue?.type(name);
    }

    public async fillAndAppendValue(fill:string,append:string){
        await this.fillInputFieldValue(fill);
        await this.appendInputValue(append)
    }
    
    
    
    
    
      
    
    //     test('should fill input field and verify value', async () => {
    //         const inputField = await page.$('#fullName');
    //         await inputField?.fill('John Doe');
    //         const value = await inputField?.inputValue();
    //         expect(value).toBe('John Doe');
            
    //     }    );
    
    //     test('should append text to input field and verify value', async () => {
    //         const inputField = await page.$('#join');
    //         await inputField?.focus();
    //         await page.keyboard.press("End");
            
    //         await inputField?.type(" Human");
    //     });
    
    //     test('get value from input field and verify it', async () => {
    //         const inputField = await page.$('#getMe');
            
    //     });
    
    //     test('should clear input field and verify value', async () => {
    //         const inputField = await page.$('#clearMe');
    //         await inputField?.fill('');
    //         const value = await inputField?.inputValue();
    //         expect(value).toBe('');
    //     });
    
    //     test('should disable input field and verify it is disabled', async () => {
    //         const inputField = await page.$('#noEdit');
    //         const isDisabled = await inputField?.isDisabled();
    //         expect(isDisabled).toBe(true);
    //     });
    
    //     test.afterAll(async () => {
    //         await page.waitForTimeout(5000);
    //         await page.close();
    //         await context.close();
    //         await browser.close();
    
    //     })
    // })

}
