import { Locator, Page } from "@playwright/test"
import { BasePage } from "./BasePage"
import { promises } from "node:dns";



export class ProductInfoPage extends BasePage {

    private readonly header: Locator;

    private readonly producetImages: Locator;

    private readonly productMetaData: Locator;

    private readonly productPricing: Locator;

    private readonly quantity:Locator;

    private readonly AddtoCart:Locator;

    private readonly successmessage:Locator;

    private readonly shoppingcartlink:Locator;

    private map: Map<string, string | number>;

    constructor(page: Page) {
        super(page);
        this.header = page.getByRole('heading', { level: 1 });
        this.producetImages = page.locator(`div#content li img`);
        this.productMetaData = page.locator(`div#content ul.list-unstyled:nth-of-type(1) li`);
        this.productPricing = page.locator(`div#content ul.list-unstyled:nth-of-type(2) li`);
        this.quantity=page.getByRole('textbox', {name:'Qty'});
        this.AddtoCart= page.getByRole('button', {name:'Add to Cart'})
        this.successmessage=page.locator(`div.alert`);
        this.shoppingcartlink= page.getByRole('link', {name:'shopping cart'})
        this.map = new Map<string, string | number>();

    }

    async getProductHeader(): Promise<string> {
        return await this.header.innerText();
    }

    async getProductImageCount(): Promise<number> {
        //await this.page.waitForTimeout(3000);
        await this.producetImages.first().waitFor({state:'visible'});
        return await this.producetImages.count();

    }

    /**
     * 
     * @returns this method is returning the actual product data: header, images, product price & pricing data
     */
    async getProductInfo():Promise<Map<string, string | number>> {
        this.map.set("productHeader", await this.getProductHeader());
        this.map.set("productImages", await this.getProductImageCount());
        await this.getProductMetaData();
        await this.getProductPricingData();
        return this.map;
    }

    private async getProductMetaData(): Promise<void> {
        let metaData = await this.productMetaData.allInnerTexts();

        for (let data of metaData) {
            let meta = data.split(":");
            let metaKey = meta[0].trim();
            let metaValue = meta[1].trim();
            this.map.set(metaKey, metaValue);
        }
    }


    private async getProductPricingData(): Promise<void> {
        let priceData = await this.productPricing.allInnerTexts();
        let productprice = priceData[0].trim();
        let exTaxPrice = priceData[1].split(":")[1].trim();
        this.map.set("productprice", productprice);
        this.map.set("ExTaxPrice", exTaxPrice);
    }

    async productAddToCart():Promise<string>{
        await this.quantity.fill('2');
        await this.AddtoCart.click();
        return await this.successmessage.innerText();
        
    }

    async shoppingCart(){
        await this.shoppingcartlink.first().click();
    }






}