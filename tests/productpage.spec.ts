import {test, expect} from '../src/fixtures/Pagefixtures';



test.beforeEach(async ({loginpage})=>{
    await loginpage.goToLoginPage();
    await loginpage.doLogin(process.env.APP_USERNAME!, process.env.APP_PASSWORD!);
});

test('comp logo exists on product page',async({basepage})=>{
    expect(await basepage.isLogoVisible()).toBeTruthy();
    
});

test('footers count  on product page',async({basepage})=>{
    expect(await basepage.getPageFootersCount()).toBe(16);
    
});

test('verify the product images count', async({homepage, searchpage, productInfoPage})=>{
    await homepage.doSearch('mac book');
    await searchpage.selectProduct('MacBook Pro');
    let imgcount=await productInfoPage.getProductImageCount();
    expect(imgcount).toBe(4);
   let actualProductInfomap= await productInfoPage.getProductInfo();
   console.log(actualProductInfomap);
   expect.soft(actualProductInfomap.get('productHeader')).toBe('MacBook Pro')
   expect.soft(actualProductInfomap.get('Brand')).toBe('Apple')
   expect.soft(actualProductInfomap.get('Product Code')).toBe('Product 18')
   expect.soft(actualProductInfomap.get('Reward Points')).toBe('800')
   expect.soft(actualProductInfomap.get('productprice')).toBe('$2,000.00')
   expect.soft(actualProductInfomap.get('ExTaxPrice')).toBe('$2,000.00')
})

test('verify successfuly added to cart', async({homepage, searchpage,productInfoPage})=>{
    await homepage.doSearch('mac book');
    await searchpage.selectProduct('MacBook Pro');
    let imgcount=await productInfoPage.getProductImageCount();
    expect(imgcount).toBe(4);
   let message= await productInfoPage.productAddToCart();
   console.log(`message is: ${message.trim()}`);
   expect.soft(message.trim()).toContain('Success: You have');
   await productInfoPage.shoppingCart();
})