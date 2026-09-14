class Playwrightconfig{

private readonly baseURL:string;
private readonly timeout:number;
private readonly retries:number;////readonly means we can use only one time

constructor(url:string,timeout:number,retries:number)
{
this.baseURL=url;
this.timeout=timeout;
this.retries=retries;

}

showConfig():void{

console.log("URL:"+this.baseURL);
console.log("Timeout:"+this.timeout);
console.log("Retries:"+this.retries);


}


}

let config=new Playwrightconfig("https://staging.app.com", 30000, 2);
console.log(config.showConfig);
console.log(config.showConfig);
