import { Page } from "playwright/test";

export default class HeaderPage {
private page: Page;
    private workspace: any = "#testing"
    constructor( page: Page) { 
        this.page = page;
    }

    public get workspaceLink(){
        return this.page.locator(this.workspace);
    }

    public async clickWorkspaceLink() {
        await this.workspaceLink.click();
    }

}