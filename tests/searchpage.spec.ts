
import {test, expect} from '../src/fixtures/Pagefixtures'




test.beforeEach(async({loginpage})=>{
     
     await loginpage.goToLoginPage();
     await loginpage.doLogin(process.env.APP_USERNAME!, process.env.APP_PASSWORD!);
    
})


test(`verify search results count`, async({homepage,searchpage})=>{
    await homepage.doSearch('macbook');
     expect(await searchpage.getProductSearchResultCount()).toBe(3);

})

test