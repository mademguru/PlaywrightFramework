import {test, expect} from '../src/fixtures/Pagefixtures'



test.beforeEach(async({loginpage})=>{
     
     await loginpage.goToLoginPage();
     await loginpage.doLogin(process.env.APP_USERNAME!, process.env.APP_PASSWORD!);
    
})


test('home page title test', async({homepage})=>{
   let title= await homepage.getpageTitle();
   console.log(`Home page title is: ${title}`);
   expect(title).toBe('My Account');
});


test('logout link exist test', async({homepage})=>{
   let condition= await homepage.isLogoutLinkExist();
  
   expect(condition).toBeTruthy;
});

test(`home page headers exist test`, async({homepage})=>{
    let allheaders=await homepage.getHomePageHeaders();
    expect.soft(allheaders).toHaveLength(4);
    expect.soft(allheaders).toEqual([
         "My Account",
         "My Orders",
         "My Affiliate Account",
         "Newsletter"
    ])
})




