

import { APIRequestContext } from "@playwright/test";
import { json } from "node:stream/consumers";

export class ApiHelper{
 private readonly request: APIRequestContext;
 private readonly baseURL:APIRequestContext;

 constructor(request:APIRequestContext, baseURL:APIRequestContext){
    this.request=request;
    this.baseURL=baseURL;

 }

 //GET
 async get(endpoint:string, headers:Record<string, string>){
    const defaultHeades= {
        Accept:"application/json",
        'Content-Type':'application/json',
        ...headers
    }
    console.log(`base url is ${this.baseURL}`);
    console.log(`URI is ${this.baseURL}${endpoint}`);
    let response=await this.request.get(`${this.baseURL}${endpoint}`, {
        headers:defaultHeades,
       
    });
    return {
        status: response.status(),
        body: response.json()
    }
 }

 //Post
 async post(endpoint:string,data:object, headers?:Record<string, string>){
    let response=await this.request.post(`${this.baseURL}${endpoint}`, {
        data:data,
        headers:headers,
        
    });
    return {
        status: response.status(),
        body: response.json()
    }
 }






}