import { Locator, Page } from "@playwright/test";

import { BasePage } from "./BasePage";
export class LoginPage extends BasePage {
    //first we have to maintain the locators, private locators
    private readonly emailid:Locator;
    private readonly password:Locator;
    private readonly loginBtn:Locator;
    private readonly forgotPassword:Locator;
    private readonly loginErrormessage:Locator;
    

      constructor(page:Page){
                super(page);
                this.emailid=page.getByRole('textbox',{name:'E-Mail Address'});
                this.password=page.getByRole(`textbox`, {name:'Password'});
                this.loginBtn= page.getByRole(`button`, {name:'Login'});
                this.forgotPassword=page.getByRole('link', {name:'Forgotten Password'}).first();
                this.loginErrormessage=page.locator(`.alert.alert-danger.alert-dismissible`);
      }

      async goToLoginPage():Promise<void>{
        console.log(process.env.BASE_URL);
        await this.page.goto(`opencart/index.php?route=account/login`);
        
      }

      async isForgotPasswordLinkExist():Promise<boolean>{
        return await this.forgotPassword.isVisible();

      }

      async doLogin(username:string, password:string):Promise<void>{ //public methods with private methods is known as encapsulation
           await this.emailid.fill(username);
           await this.password.fill(password);
           //await this.page.pause();
           await this.loginBtn.click();
          // await this.page.pause();
      }

       async isInvalidLoginErrorDisplayed():Promise<boolean>{
        return await this.loginErrormessage.isVisible();

      }


}