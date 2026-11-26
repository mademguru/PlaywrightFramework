# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: productpage.spec.ts >> verify successfuly added to cart
- Location: tests\productpage.spec.ts:28:1

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

- Expected  - 0
+ Received  + 1

  Success: You have added MacBook Pro to your shopping cart!
+ ×
```

# Page snapshot

```yaml
- generic [active] [ref=f4e1]:
  - navigation [ref=f4e2]:
    - generic [ref=f4e3]:
      - button "$ Currency " [ref=f4e7] [cursor=pointer]:
        - strong [ref=f4e8]: $
        - text: Currency
        - generic [ref=f4e9]: 
      - list [ref=f4e11]:
        - listitem [ref=f4e12]:
          - link "" [ref=f4e13] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=information/contact
          - text: "123456789"
        - listitem [ref=f4e15]:
          - link " My Account" [ref=f4e16] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/account
            - generic [ref=f4e17]: 
            - text: My Account
        - listitem [ref=f4e19]:
          - link " Wish List (0)" [ref=f4e20] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/wishlist
            - generic [ref=f4e21]: 
            - text: Wish List (0)
        - listitem [ref=f4e22]:
          - link " Shopping Cart" [ref=f4e23] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=checkout/cart
            - generic [ref=f4e24]: 
            - text: Shopping Cart
        - listitem [ref=f4e25]:
          - link " Checkout" [ref=f4e26] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=checkout/checkout
            - generic [ref=f4e27]: 
            - text: Checkout
  - banner [ref=f4e28]:
    - generic [ref=f4e30]:
      - link [ref=f4e33] [cursor=pointer]:
        - /url: https://naveenautomationlabs.com/opencart/index.php?route=common/home
        - img "naveenopencart" [ref=f4e34]
      - generic [ref=f4e36]:
        - textbox "Search" [ref=f4e37]
        - button "" [ref=f4e39] [cursor=pointer]
      - generic [ref=f4e42]:
        - button " 68 item(s) - $136,000.00" [ref=f4e43] [cursor=pointer]:
          - generic [ref=f4e44]: 
          - text: 68 item(s) - $136,000.00
        - text:   
  - navigation [ref=f4e46]:
    - generic: 
    - list [ref=f4e48]:
      - listitem [ref=f4e49]:
        - link "Desktops" [ref=f4e50] [cursor=pointer]:
          - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/category&path=20
      - listitem [ref=f4e51]:
        - link "Laptops & Notebooks" [ref=f4e52] [cursor=pointer]:
          - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/category&path=18
      - listitem [ref=f4e53]:
        - link "Components" [ref=f4e54] [cursor=pointer]:
          - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/category&path=25
      - listitem [ref=f4e55]:
        - link "Tablets" [ref=f4e56] [cursor=pointer]:
          - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/category&path=57
      - listitem [ref=f4e57]:
        - link "Software" [ref=f4e58] [cursor=pointer]:
          - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/category&path=17
      - listitem [ref=f4e59]:
        - link "Phones & PDAs" [ref=f4e60] [cursor=pointer]:
          - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/category&path=24
      - listitem [ref=f4e61]:
        - link "Cameras" [ref=f4e62] [cursor=pointer]:
          - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/category&path=33
      - listitem [ref=f4e63]:
        - link "MP3 Players" [ref=f4e64] [cursor=pointer]:
          - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/category&path=34
  - generic [ref=f4e65]:
    - list [ref=f4e66]:
      - listitem [ref=f4e67]:
        - link "" [ref=f4e68] [cursor=pointer]:
          - /url: https://naveenautomationlabs.com/opencart/index.php?route=common/home
      - listitem [ref=f4e70]:
        - link "Shopping Cart" [ref=f4e71] [cursor=pointer]:
          - /url: https://naveenautomationlabs.com/opencart/index.php?route=checkout/cart
    - generic [ref=f4e72]:
      - generic [ref=f4e73]: 
      - text: Products marked with *** are not available in the desired quantity or not in stock!
      - button "×" [ref=f4e74] [cursor=pointer]
    - generic [ref=f4e76]:
      - heading "Shopping Cart (0.00kg)" [level=1] [ref=f4e77]
      - table [ref=f4e80]:
        - rowgroup [ref=f4e81]:
          - row [ref=f4e82]:
            - cell "Image" [ref=f4e83]
            - cell "Product Name" [ref=f4e84]
            - cell "Model" [ref=f4e85]
            - cell "Quantity" [ref=f4e86]
            - cell "Unit Price" [ref=f4e87]
            - cell "Total" [ref=f4e88]
        - rowgroup [ref=f4e89]:
          - row [ref=f4e90]:
            - cell [ref=f4e91]:
              - link [ref=f4e92] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/product&product_id=45
                - img "MacBook Pro" [ref=f4e93]
            - cell [ref=f4e94]:
              - link "MacBook Pro" [ref=f4e95] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/product&product_id=45
              - text: "*** Reward Points: 54400"
            - cell "Product 18" [ref=f4e96]
            - cell [ref=f4e97]:
              - generic [ref=f4e98]:
                - textbox [ref=f4e99]: "68"
                - generic [ref=f4e100]:
                  - button "" [ref=f4e101] [cursor=pointer]
                  - button "" [ref=f4e103] [cursor=pointer]
            - cell "$2,000.00" [ref=f4e105]
            - cell "$136,000.00" [ref=f4e106]
      - heading "What would you like to do next?" [level=2] [ref=f4e107]
      - paragraph [ref=f4e108]: Choose if you have a discount code or reward points you want to use or would like to estimate your delivery cost.
      - generic [ref=f4e109]:
        - heading [level=4] [ref=f4e112]:
          - link "Use Coupon Code " [ref=f4e113] [cursor=pointer]:
            - /url: "#collapse-coupon"
            - text: Use Coupon Code
            - generic [ref=f4e114]: 
        - generic [ref=f4e115]:
          - heading [level=4] [ref=f4e117]:
            - link "Estimate Shipping & Taxes " [ref=f4e118] [cursor=pointer]:
              - /url: "#collapse-shipping"
              - text: Estimate Shipping & Taxes
              - generic [ref=f4e119]: 
          - text: "* * *"
        - heading [level=4] [ref=f4e122]:
          - link "Use Gift Certificate " [ref=f4e123] [cursor=pointer]:
            - /url: "#collapse-voucher"
            - text: Use Gift Certificate
            - generic [ref=f4e124]: 
      - table [ref=f4e127]:
        - rowgroup [ref=f4e128]:
          - row [ref=f4e129]:
            - cell [ref=f4e130]:
              - strong [ref=f4e131]: "Sub-Total:"
            - cell "$136,000.00" [ref=f4e132]
          - row [ref=f4e133]:
            - cell [ref=f4e134]:
              - strong [ref=f4e135]: "Total:"
            - cell "$136,000.00" [ref=f4e136]
      - generic [ref=f4e137]:
        - link "Continue Shopping" [ref=f4e139] [cursor=pointer]:
          - /url: https://naveenautomationlabs.com/opencart/index.php?route=common/home
        - link "Checkout" [ref=f4e141] [cursor=pointer]:
          - /url: https://naveenautomationlabs.com/opencart/index.php?route=checkout/checkout
  - contentinfo [ref=f4e142]:
    - generic [ref=f4e143]:
      - generic [ref=f4e144]:
        - generic [ref=f4e145]:
          - heading "Information" [level=5] [ref=f4e146]
          - list [ref=f4e147]:
            - listitem [ref=f4e148]:
              - link "About Us" [ref=f4e149] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=information/information&information_id=4
            - listitem [ref=f4e150]:
              - link "Delivery Information" [ref=f4e151] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=information/information&information_id=6
            - listitem [ref=f4e152]:
              - link "Privacy Policy" [ref=f4e153] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=information/information&information_id=3
            - listitem [ref=f4e154]:
              - link "Terms & Conditions" [ref=f4e155] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=information/information&information_id=5
        - generic [ref=f4e156]:
          - heading "Customer Service" [level=5] [ref=f4e157]
          - list [ref=f4e158]:
            - listitem [ref=f4e159]:
              - link "Contact Us" [ref=f4e160] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=information/contact
            - listitem [ref=f4e161]:
              - link "Returns" [ref=f4e162] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/return/add
            - listitem [ref=f4e163]:
              - link "Site Map" [ref=f4e164] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=information/sitemap
        - generic [ref=f4e165]:
          - heading "Extras" [level=5] [ref=f4e166]
          - list [ref=f4e167]:
            - listitem [ref=f4e168]:
              - link "Brands" [ref=f4e169] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/manufacturer
            - listitem [ref=f4e170]:
              - link "Gift Certificates" [ref=f4e171] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/voucher
            - listitem [ref=f4e172]:
              - link "Affiliate" [ref=f4e173] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=affiliate/login
            - listitem [ref=f4e174]:
              - link "Specials" [ref=f4e175] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/special
        - generic [ref=f4e176]:
          - heading "My Account" [level=5] [ref=f4e177]
          - list [ref=f4e178]:
            - listitem [ref=f4e179]:
              - link "My Account" [ref=f4e180] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/account
            - listitem [ref=f4e181]:
              - link "Order History" [ref=f4e182] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/order
            - listitem [ref=f4e183]:
              - link "Wish List" [ref=f4e184] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/wishlist
            - listitem [ref=f4e185]:
              - link "Newsletter" [ref=f4e186] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/newsletter
      - separator [ref=f4e187]
      - paragraph [ref=f4e188]:
        - text: Powered By
        - link "OpenCart" [ref=f4e189] [cursor=pointer]:
          - /url: http://www.opencart.com
        - text: naveenopencart © 2026
```

# Test source

```ts
  1  | 
  2  | 
  3  | import {test, expect} from '../src/fixtures/Pagefixtures';
  4  | import { HomePage } from '../src/pages/HomePage';
  5  | import { ProductInfoPage } from '../src/pages/ProductInfoPage';
  6  | 
  7  | 
  8  | test.beforeEach(async ({loginpage})=>{
  9  |     await loginpage.goToLoginPage();
  10 |     await loginpage.doLogin(process.env.APP_USERNAME!, process.env.APP_PASSWORD!);
  11 | });
  12 | 
  13 | test('verify the product images count', async({homepage, searchpage, productInfoPage})=>{
  14 |     await homepage.doSearch('mac book');
  15 |     await searchpage.selectProduct('MacBook Pro');
  16 |     let imgcount=await productInfoPage.getProductImageCount();
  17 |     expect(imgcount).toBe(4);
  18 |    let actualProductInfomap= await productInfoPage.getProductInfo();
  19 |    console.log(actualProductInfomap);
  20 |    expect.soft(actualProductInfomap.get('productHeader')).toBe('MacBook Pro')
  21 |    expect.soft(actualProductInfomap.get('Brand')).toBe('Apple')
  22 |    expect.soft(actualProductInfomap.get('Product Code')).toBe('Product 18')
  23 |    expect.soft(actualProductInfomap.get('Reward Points')).toBe('800')
  24 |    expect.soft(actualProductInfomap.get('productprice')).toBe('$2,000.00')
  25 |    expect.soft(actualProductInfomap.get('ExTaxPrice')).toBe('$2,000.00')
  26 | })
  27 | 
  28 | test('verify successfuly added to cart', async({homepage, searchpage,productInfoPage})=>{
  29 |     await homepage.doSearch('mac book');
  30 |     await searchpage.selectProduct('MacBook Pro');
  31 |     let imgcount=await productInfoPage.getProductImageCount();
  32 |     expect(imgcount).toBe(4);
  33 |    let message= await productInfoPage.productAddToCart();
  34 |    console.log(`message is: ${message}`);
> 35 |    expect.soft(message.trim()).toBe('Success: You have added MacBook Pro to your shopping cart!');
     |                                ^ Error: expect(received).toBe(expected) // Object.is equality
  36 |    await productInfoPage.shoppingCart();
  37 | })
```