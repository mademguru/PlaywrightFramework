
import {test, expect} from '@playwright/test';

import { LoginPage } from '../src/pages/LoginPage';
import { HomePage } from '../src/pages/HomePage';

   let loginpage:LoginPage;
   let homepage:HomePage

test.beforeEach(async({page})=>{
       loginpage= new LoginPage(page);
      await loginpage.goToLoginPage();
      homepage=new HomePage(page);
   
})

test('login page title test', async({page})=>{
     const pagetitle=await loginpage.getpageTitle();
      console.log(`login page title: `, pagetitle);
      expect(pagetitle).toBe('Account Login');
      
})

test('forgot password link exist', async({page})=>{
      
      let cond=await loginpage.isForgotPasswordLinkExist();
      expect(cond).toBeTruthy();
})


test('user able to login to app test', async()=>{
    await loginpage.doLogin('pwtestbatch@open.com', 'pw123');
    expect(await homepage.isLogoutLinkExist()).toBeTruthy();
    expect(await homepage.getpageTitle()).toBe('My Account');
    

})