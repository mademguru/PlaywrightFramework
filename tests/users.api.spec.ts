import { test, expect } from '../src/fixtures/apifixtures';
import { BasePage } from '../src/pages/BasePage';

const TOKEN = process.env.API_TOKEN;
const AUTH_HEADER = { Authorization: `Bearer ${TOKEN}` };

// Get test:
test('GET API --- get all users', async ({ apihelper }) => {
     const response = await apihelper.get('public/v2/users', AUTH_HEADER);
     expect(response.status).toBe(200);
    // expect(response.body.length).toBeGreaterThan(0);
});


test(`POST API-- Create an user`, async ({ apihelper }) => {

     let userData = {
          name: 'Mohan API',
          email: `automation_${Date.now()}@open.com`,
          gender: 'male',
          status: 'active'
     }
    let response= await apihelper.post('public/v2/users', userData, AUTH_HEADER);
     expect(response.status).toBe(201);
     expect((await response.body).name).toBe(userData.name);
    // console.log(`Created user id is  ${response.body.id}`);
})



test('window handles', async({apihelper, page})=>{
     await page.goto('url');
     

})