import { test as baseTest } from '@playwright/test';
import { ApiHelper } from '../api/apiHelper';



type MyFixtures = {
    apihelper: ApiHelper
};

export let test = baseTest.extend<MyFixtures>({
    apihelper: async ({ request }, use) =>{
          const apihelper=new ApiHelper(
             request,
              process.env.API_BASE_URL!
            );
              await use(apihelper);
    }
    
})

export { expect } from '@playwright/test';