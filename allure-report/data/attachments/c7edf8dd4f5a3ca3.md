# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: loginpagefix.spec.ts >> user able to login to app test
- Location: tests\loginpagefix.spec.ts:23:1

# Error details

```
Error: page.goto: Protocol error (Page.navigate): Cannot navigate to invalid URL
Call log:
  - navigating to "opencart/index.php?route=account/login", waiting until "load"

```

# Test source

```ts
  1  | import { Locator, Page } from "@playwright/test";
  2  | 
  3  | import { BasePage } from "./BasePage";
  4  | export class LoginPage extends BasePage {
  5  |     //first we have to maintain the locators, private locators
  6  |     private readonly emailid:Locator;
  7  |     private readonly password:Locator;
  8  |     private readonly loginBtn:Locator;
  9  |     private readonly forgotPassword:Locator;
  10 | 
  11 |       constructor(page:Page){
  12 |                 super(page);
  13 |                 this.emailid=page.getByRole('textbox',{name:'E-Mail Address'});
  14 |                 this.password=page.getByRole(`textbox`, {name:'Password'});
  15 |                 this.loginBtn= page.getByRole(`button`, {name:'Login'});
  16 |                 this.forgotPassword=page.getByRole('link', {name:'Forgotten Password'}).first();
  17 |       }
  18 | 
  19 |       async goToLoginPage():Promise<void>{
  20 |         console.log(process.env.BASE_URL);
> 21 |         await this.page.goto(`opencart/index.php?route=account/login`);
     |                         ^ Error: page.goto: Protocol error (Page.navigate): Cannot navigate to invalid URL
  22 |         
  23 |       }
  24 | 
  25 |       async getLoginPageTitle():Promise<string>{
  26 |           return await this.page.title();
  27 |       }
  28 | 
  29 |       async isForgotPasswordLinkExist():Promise<boolean>{
  30 |         return await this.forgotPassword.isVisible();
  31 | 
  32 |       }
  33 | 
  34 |       async doLogin(username:string, password:string):Promise<void>{ //public methods with private methods is known as encapsulation
  35 |            await this.emailid.fill(username);
  36 |            await this.password.fill(password);
  37 |            await this.page.pause();
  38 |            await this.loginBtn.click();
  39 | 
  40 | 
  41 |           // await this.page.pause();
  42 |       }
  43 | 
  44 | 
  45 | }
```