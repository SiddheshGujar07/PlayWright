///Ressolve Example

let checkAuth=Promise.resolve("Auth ok");
let checkDB=Promise.resolve("DB ok");
let checkCache=Promise.resolve("Cache Ok");

Promise.all([checkAuth,checkDB,checkCache]).then(function(result)
{

console.log("All checks :",result);

})   

//Reject Example

Promise.all([

Promise.resolve("ok"),Promise.reject("DB DOWN"),Promise.reject("Cache Not clear")

]).then(function(r)
{
console.log("r",r);

}).catch(function(error)
{


console.log("Failed",error);

})

