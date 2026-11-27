import { Locator, Page } from "@playwright/test";

export class BasePage {
    protected readonly page: Page; //child of basepage class can access

    //common locators across all pages:

    protected readonly logo: Locator;
    protected readonly searchbox: Locator;
    protected readonly searchIcon: Locator;
    protected readonly footerLinks: Locator;
    protected readonly currency: Locator;
    protected readonly cartButton: Locator;
    protected readonly productButton:Locator;

    constructor(page: Page) {
        this.page = page;
        this.logo = page.getByAltText('naveenopencart');
        this.searchbox = page.getByPlaceholder('Search');
        this.searchIcon = page.locator(`div#search button`);
        this.currency = page.locator(`#form-currency`);
        this.footerLinks = page.locator(`footer a`);
        this.cartButton = page.locator(`div#cart button`);
        this.productButton = page.locator(`div#cart button`);

    }

    //common locators/functions/actions will be define in base page

    async isLogoVisible(): Promise<boolean> {
        return await this.logo.isVisible();
    }

    async isSearchBoxVisible(): Promise<boolean> {
        return await this.searchbox.isVisible();
    }

    async getPageFooters(): Promise<string[]> {
        return await this.footerLinks.allInnerTexts();
    }

    async getPageFootersCount(): Promise<number> {
        return await this.footerLinks.count();
    }

    //page level generic methods:
    async getpageTitle(): Promise<string> {
        return await this.page.title();
    }

    getCurrentUrl():string{
        return this.page.url();
    }

    async waitForpageLoad(){
        await this.page.waitForLoadState('load');
    }
     async waitForpageLoadState(){
        await this.page.waitForLoadState('load');
    }

    async takeScreenshot(name:string){
        return await this.page.screenshot({
            fullPage:true,
            path:`reports/screenshot/${name}.png`
        })
    }

    async tearDown(){
        await this.page.close();
    }


}
