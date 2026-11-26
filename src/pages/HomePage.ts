import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";



export class HomePage extends BasePage {

    private readonly logoutLink: Locator;
    private readonly headers: Locator;




    constructor(page: Page) {
        super(page);
        this.logoutLink = page.getByRole('link', { name: 'Logout' });
        this.headers = page.getByRole('heading', { level: 2 });



    }



    async isLogoutLinkExist(): Promise<boolean> {
        return this.logoutLink.isVisible();
    }

    async getHomePageHeaders(): Promise<string[]> {
        return await this.headers.allInnerTexts();
    }

    async doSearch(searchkey: string) {
        await this.searchbox.fill(searchkey);
        await this.searchIcon.click();

    }


}