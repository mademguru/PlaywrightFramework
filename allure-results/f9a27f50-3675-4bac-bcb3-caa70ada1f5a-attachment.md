# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api\userapi.spec.ts >> get user test 
- Location: tests\api\userapi.spec.ts:10:1

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 200
Received: 401
```

# Test source

```ts
  1  | 
  2  | import {test, expect, request} from '@playwright/test'
  3  | 
  4  | let AUTH_TOKEN={Authorization:'Bearer gorest_IAASbfriccOJZuzWYHjqD9dnIIbk1vKoq4B8bNUoEMd2fMMcS'}
  5  | 
  6  | //js Object data
  7  | 
  8  | 
  9  | 
  10 | test('get user test ',async({request})=>{
  11 |           let response=await request.get('https://gorest.co.in/public/v2/users/8716513',
  12 |             {
  13 |                 headers:AUTH_TOKEN
  14 |             });
  15 |             //console.log(response);
  16 |             console.log(await response.json());
  17 |             console.log(`status code is ${response.status()}`);
> 18 |             expect(response.status()).toBe(200);
     |                                       ^ Error: expect(received).toBe(expected) // Object.is equality
  19 | })
  20 | 
  21 | test('create user test ',async({request})=>{
  22 |     let userData={
  23 |     name:"udaySS",
  24 |     email:`automation_${Date.now()}@open.com`,
  25 |     gender:"male",
  26 |     status:"Inactive"
  27 | 
  28 | }
  29 |           let response=await request.post('https://gorest.co.in/public/v2/users',
  30 |             {
  31 |                 headers:AUTH_TOKEN,
  32 |                 data:userData
  33 |                 
  34 |             });
  35 |             //console.log(response);
  36 |             console.log(await response.json());
  37 |             console.log(`status code is ${response.status()}`);
  38 |             console.log(`status text is ${response.statusText()}`);
  39 | })
  40 | 
  41 | 
  42 | test('Update user test ',async({request})=>{
  43 |     let userData={
  44 |     name:"uday101",
  45 |     email:`automation_${Date.now()}@open.com`,
  46 |     gender:"male",
  47 |     status:"Inactive"
  48 | 
  49 | }
  50 |           let response=await request.put('https://gorest.co.in/public/v2/users/8716989',
  51 |             {
  52 |                 headers:AUTH_TOKEN,
  53 |                 data:userData
  54 |                 
  55 |             });
  56 |             //console.log(response);
  57 |             console.log(await response.json());
  58 |             console.log(`status code is ${response.status()}`);
  59 |             console.log(`status text is ${response.statusText()}`);
  60 | })
  61 | 
  62 | 
  63 | test('Delete user test ',async({request})=>{
  64 | 
  65 |     let response=await request.delete('https://gorest.co.in/public/v2/users/8716989',
  66 |             {
  67 |                 headers:AUTH_TOKEN,
  68 |             }
  69 |         )
  70 |         console.log(response.status());
  71 |         console.log(response.statusText());
  72 | 
  73 | });
```