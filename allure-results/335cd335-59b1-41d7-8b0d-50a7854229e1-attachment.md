# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: productpage.spec.ts >> verify successfuly added to cart
- Location: tests\productpage.spec.ts:28:1

# Error details

```
Error: locator.fill: Target page, context or browser has been closed
Call log:
  - waiting for getByRole('textbox', { name: 'Qty' })

```

# Test source

```ts
  1  | import { Locator, Page } from "@playwright/test"
  2  | import { BasePage } from "./BasePage"
  3  | import { promises } from "node:dns";
  4  | 
  5  | 
  6  | 
  7  | export class ProductInfoPage extends BasePage {
  8  | 
  9  |     private readonly header: Locator;
  10 | 
  11 |     private readonly producetImages: Locator;
  12 | 
  13 |     private readonly productMetaData: Locator;
  14 | 
  15 |     private readonly productPricing: Locator;
  16 | 
  17 |     private readonly quantity:Locator;
  18 | 
  19 |     private readonly AddtoCart:Locator;
  20 | 
  21 |     private readonly successmessage:Locator;
  22 | 
  23 |     private map: Map<string, string | number>;
  24 | 
  25 |     constructor(page: Page) {
  26 |         super(page);
  27 |         this.header = page.getByRole('heading', { level: 1 });
  28 |         this.producetImages = page.locator(`div#content li img`);
  29 |         this.productMetaData = page.locator(`div#content ul.list-unstyled:nth-of-type(1) li`);
  30 |         this.productPricing = page.locator(`div#content ul.list-unstyled:nth-of-type(2) li`);
  31 |         this.quantity=page.getByRole('textbox', {name:'Qty'});
  32 |         this.AddtoCart= page.getByRole('button', {name:'Add to Cart'})
  33 |         this.successmessage=page.locator(`div.alert`);
  34 |         this.map = new Map<string, string | number>();
  35 | 
  36 |     }
  37 | 
  38 |     async getProductHeader(): Promise<string> {
  39 |         return await this.header.innerText();
  40 |     }
  41 | 
  42 |     async getProductImageCount(): Promise<number> {
  43 |         //await this.page.waitForTimeout(3000);
  44 |         await this.producetImages.first().waitFor({state:'visible'});
  45 |         return await this.producetImages.count();
  46 | 
  47 |     }
  48 | 
  49 |     /**
  50 |      * 
  51 |      * @returns this method is returning the actual product data: header, images, product price & pricing data
  52 |      */
  53 |     async getProductInfo():Promise<Map<string, string | number>> {
  54 |         this.map.set("productHeader", await this.getProductHeader());
  55 |         this.map.set("productImages", await this.getProductImageCount());
  56 |         await this.getProductMetaData();
  57 |         await this.getProductPricingData();
  58 |         return this.map;
  59 |     }
  60 | 
  61 |     private async getProductMetaData(): Promise<void> {
  62 |         let metaData = await this.productMetaData.allInnerTexts();
  63 | 
  64 |         for (let data of metaData) {
  65 |             let meta = data.split(":");
  66 |             let metaKey = meta[0].trim();
  67 |             let metaValue = meta[1].trim();
  68 |             this.map.set(metaKey, metaValue);
  69 |         }
  70 |     }
  71 | 
  72 | 
  73 |     private async getProductPricingData(): Promise<void> {
  74 |         let priceData = await this.productPricing.allInnerTexts();
  75 |         let productprice = priceData[0].trim();
  76 |         let exTaxPrice = priceData[1].split(":")[1].trim();
  77 |         this.map.set("productprice", productprice);
  78 |         this.map.set("ExTaxPrice", exTaxPrice);
  79 |     }
  80 | 
  81 |     async productAddToCart():Promise<string>{
> 82 |         await this.quantity.fill('2');
     |                             ^ Error: locator.fill: Target page, context or browser has been closed
  83 |         await this.AddtoCart.click();
  84 |         return await this.successmessage.innerText();
  85 |     }
  86 | 
  87 | 
  88 | 
  89 | 
  90 | 
  91 | 
  92 | }
```