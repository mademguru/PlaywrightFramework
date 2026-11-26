
import { test as baseTest } from '@playwright/test'
import { LoginPage } from "../pages/LoginPage"
import { HomePage } from "../pages/HomePage";
import { CsvHelper } from '../utils/CsvHepler';
import { ExcelHelper } from '../utils/ExcelUtils';
import { SearchPage } from '../pages/SearchPage';
import { ProductInfoPage } from '../pages/ProductInfoPage';
import { BasePage } from '../pages/BasePage';



type pageFixtures = {
    basepage:BasePage,
    loginpage: LoginPage,
    homepage: HomePage,
    testData: Record<string, string>[],
    excelData: Record<string, string>[],
    searchpage: SearchPage,
    productInfoPage: ProductInfoPage

}


export const test = baseTest.extend<pageFixtures>(
    {
        basepage: async ({ page }, use) => {
            let basepage = new BasePage(page);
            await use(basepage);
        },
        loginpage: async ({ page }, use) => {
            let loginpage = new LoginPage(page);
            await use(loginpage);
        },
        homepage: async ({ page }, use) => {
            let homepage = new HomePage(page);
            await use(homepage);
        },
        searchpage: async ({ page }, use) => {
            await use(new SearchPage(page));
        },
        productInfoPage: async({page}, use)=>{
            await use(new ProductInfoPage(page));
        },
        testData: async ({ }, use) => {
            let testData = CsvHelper.readCsv('src/data/logindata.csv');
            await use(testData);
        },
        excelData: async ({ }, use) => {
            let excelData = ExcelHelper.readExcel('src/data/logindata.json');
            await use(excelData);
        },
       
    })

export { expect } from '@playwright/test'