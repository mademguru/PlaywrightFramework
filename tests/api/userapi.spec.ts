
import {test, expect, request} from '@playwright/test'

let AUTH_TOKEN={Authorization:'Bearer gorest_DlPQbzG1Rlmi4C4aqmOqvRGJh7fKdtA4wZSa6d72LnR1HEm8h'}

//js Object data

test.describe.serial('User life cycle', ()=>{
    let idvalue:any;
    

test('get user test ',async({request})=>{
          let response=await request.get('https://gorest.co.in/public/v2/users/8716513',
            {
                headers:AUTH_TOKEN
            });
            //console.log(response);
            console.log(await response.json());
            console.log(`status code is ${response.status()}`);
            expect(response.status()).toBe(200);
})

test('create user test ',async({request})=>{
    let userData={
    name:"udaySS",
    email:`automation_${Date.now()}@open.com`,
    gender:"male",
    status:"Inactive"

}
          let response=await request.post('https://gorest.co.in/public/v2/users',
            {
                headers:AUTH_TOKEN,
                data:userData
                
            });
            //console.log(response);
            console.log(await response.json());
            console.log(`status code is ${response.status()}`);
            console.log(`status text is ${response.statusText()}`);
            let data= await response.json();
            idvalue=data.id;

})


test('Update user test ',async({request})=>{
    let userData={
    name:"uday101",
    email:`automation_${Date.now()}@open.com`,
    gender:"male",
    status:"Inactive"

}
          let response=await request.put('https://gorest.co.in/public/v2/users/8716989',
            {
                headers:AUTH_TOKEN,
                data:userData
                
            });
            //console.log(response);
            console.log(await response.json());
            console.log(`status code is ${response.status()}`);
            console.log(`status text is ${response.statusText()}`);
})


test('Delete user test ',async({request})=>{
    console.log(`Generated value is ${idvalue}`);

    let response=await request.delete(`https://gorest.co.in/public/v2/users/${idvalue}`,
            {
                headers:AUTH_TOKEN,
            }
        )
        console.log(response.status());
        console.log(response.statusText());

});

})



