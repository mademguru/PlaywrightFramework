
import {test, expect} from '../src/fixtures/Pagefixtures'
import { LoginPage } from '../src/pages/LoginPage';
import { CsvHelper } from '../src/utils/CsvHepler';
import { ExcelHelper } from '../src/utils/ExcelUtils';
import { JsonHelper } from '../src/utils/JsonHelper';




test.beforeEach(async ({loginpage})=>{
   await loginpage.goToLoginPage();
    
})

test('login page title test', async({loginpage})=>{
     const pagetitle=await loginpage.getpageTitle();
      console.log(`login page title: `, pagetitle);
      expect(pagetitle).toBe('Account Login');
      
})

test('forgot password link exist', async({loginpage})=>{
     let cond= await loginpage.isForgotPasswordLinkExist();
      expect(cond).toBeTruthy();
})


test('user able to login to app test', async({loginpage, homepage})=>{
    console.log(`username is ${process.env.APP_USERNAME} and password is ${process.env.APP_PASSWORD}`);
    await loginpage.doLogin(process.env.APP_USERNAME!, process.env.APP_PASSWORD!);
    expect(await homepage.isLogoutLinkExist()).toBeTruthy();
    expect(await homepage.getpageTitle()).toBe('My Account');
    

})



//sequence mode -- only 1 test is running 
test('login app with multiple valid and invalid user-credentials', async({loginpage, testData})=>{
    for(let row of testData){
        await loginpage.doLogin(row.username, row.password);
        expect(await loginpage.isInvalidLoginErrorDisplayed()).toBeTruthy();
    }
});


let testData=  CsvHelper.readCsv('src/data/logindata.csv');

for(let row of testData){
    test(`ivalid login with - ${row.username} -  ${row.password}`, async({loginpage})=>{
          await loginpage.doLogin(row.username, row.password);
          expect(await loginpage.isInvalidLoginErrorDisplayed()).toBeTruthy();
    })
}


//Ms excel - office latest
//xlsx format
//maintenance is tough

// let loginTestData= ExcelHelper.readExcel("src/data/openCartTestData.xlsx");

// for(let row of loginTestData){
//     test(`ivalid login with excel data- ${row.username} -  ${row.password}`, async({loginpage})=>{
//           await loginpage.doLogin(row.username, row.password);
//           expect(await loginpage.isInvalidLoginErrorDisplayed()).toBeTruthy();
//     })
// }


let loginJSONData= JsonHelper.readJson('src/data/logindata.json');

for(let row of loginJSONData){
    test(`ivalid login with Json data- ${row.username} -  ${row.password}`, async({loginpage})=>{
          await loginpage.doLogin(row.username, row.password);
          expect(await loginpage.isInvalidLoginErrorDisplayed()).toBeTruthy();
    })
}




//csv vs excel vs json
