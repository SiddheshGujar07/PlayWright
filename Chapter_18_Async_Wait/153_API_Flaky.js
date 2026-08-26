///Flaky means Total Test cases is 100 and 97 is passed and 3 iis fail again rerun a test case of total 3 out of 2 is pass and 1 is fail.So 2 is pass is called a flaky test cases


let attempt=0;

function flakyApi()
{

attempt++
if (attempt<3)
{

    return Promise.resolve("Attempt is scuccess"+attempt);

}
  return Promise.reject("Attempt is failed"+attempt);


}

async function retryTesting (maxRetries)
{

for (let i=0;i<=maxRetries;i++)
{

try{

    let result=await flakyApi()
    console.log("Pass Promise"+" "+ result);
}
catch(error)
{
    console.log("Fail Promise",error);
}




}


}
retryTesting(5);


