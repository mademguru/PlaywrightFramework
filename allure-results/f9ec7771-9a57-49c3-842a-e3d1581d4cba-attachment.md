# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: productpage.spec.ts >> verify successfuly added to cart
- Location: tests\productpage.spec.ts:28:1

# Error details

```
Error: locator.innerText: Target page, context or browser has been closed
Call log:
  - waiting for locator('div.alert')

```

# Test source

```ts
  1   | import { Locator, Page } from "@playwright/test"
  2   | import { BasePage } from "./BasePage"
  3   | import { promises } from "node:dns";
  4   | 
  5   | 
  6   | 
  7   | export class ProductInfoPage extends BasePage {
  8   | 
  9   |     private readonly header: Locator;
  10  | 
  11  |     private readonly producetImages: Locator;
  12  | 
  13  |     private readonly productMetaData: Locator;
  14  | 
  15  |     private readonly productPricing: Locator;
  16  | 
  17  |     private readonly quantity:Locator;
  18  | 
  19  |     private readonly AddtoCart:Locator;
  20  | 
  21  |     private readonly successmessage:Locator;
  22  | 
  23  |     private readonly shoppingcartlink:Locator;
  24  | 
  25  |     private map: Map<string, string | number>;
  26  | 
  27  |     constructor(page: Page) {
  28  |         super(page);
  29  |         this.header = page.getByRole('heading', { level: 1 });
  30  |         this.producetImages = page.locator(`div#content li img`);
  31  |         this.productMetaData = page.locator(`div#content ul.list-unstyled:nth-of-type(1) li`);
  32  |         this.productPricing = page.locator(`div#content ul.list-unstyled:nth-of-type(2) li`);
  33  |         this.quantity=page.getByRole('textbox', {name:'Qty'});
  34  |         this.AddtoCart= page.getByRole('button', {name:'Add to Cart'})
  35  |         this.successmessage=page.locator(`div.alert`);
  36  |         this.shoppingcartlink= page.getByRole('link', {name:'shopping cart'})
  37  |         this.map = new Map<string, string | number>();
  38  | 
  39  |     }
  40  | 
  41  |     async getProductHeader(): Promise<string> {
  42  |         return await this.header.innerText();
  43  |     }
  44  | 
  45  |     async getProductImageCount(): Promise<number> {
  46  |         //await this.page.waitForTimeout(3000);
  47  |         await this.producetImages.first().waitFor({state:'visible'});
  48  |         return await this.producetImages.count();
  49  | 
  50  |     }
  51  | 
  52  |     /**
  53  |      * 
  54  |      * @returns this method is returning the actual product data: header, images, product price & pricing data
  55  |      */
  56  |     async getProductInfo():Promise<Map<string, string | number>> {
  57  |         this.map.set("productHeader", await this.getProductHeader());
  58  |         this.map.set("productImages", await this.getProductImageCount());
  59  |         await this.getProductMetaData();
  60  |         await this.getProductPricingData();
  61  |         return this.map;
  62  |     }
  63  | 
  64  |     private async getProductMetaData(): Promise<void> {
  65  |         let metaData = await this.productMetaData.allInnerTexts();
  66  | 
  67  |         for (let data of metaData) {
  68  |             let meta = data.split(":");
  69  |             let metaKey = meta[0].trim();
  70  |             let metaValue = meta[1].trim();
  71  |             this.map.set(metaKey, metaValue);
  72  |         }
  73  |     }
  74  | 
  75  | 
  76  |     private async getProductPricingData(): Promise<void> {
  77  |         let priceData = await this.productPricing.allInnerTexts();
  78  |         let productprice = priceData[0].trim();
  79  |         let exTaxPrice = priceData[1].split(":")[1].trim();
  80  |         this.map.set("productprice", productprice);
  81  |         this.map.set("ExTaxPrice", exTaxPrice);
  82  |     }
  83  | 
  84  |     async productAddToCart():Promise<string>{
  85  |         await this.quantity.fill('2');
  86  |         await this.AddtoCart.click();
> 87  |         return await this.successmessage.innerText();
      |                                          ^ Error: locator.innerText: Target page, context or browser has been closed
  88  |         
  89  |     }
  90  | 
  91  |     async shoppingCart(){
  92  |         await this.shoppingcartlink.first().click();
  93  |     }
  94  | 
  95  | 
  96  | 
  97  | 
  98  | 
  99  | 
  100 | }
```