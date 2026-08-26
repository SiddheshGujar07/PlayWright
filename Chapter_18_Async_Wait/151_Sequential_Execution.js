//When Step2 depends on Step1,
// you MUST run them sequentially.

function apiCall(name)
{

    return new Promise(function(ressolve)

{

setTimeout (function()
{

ressolve(name+":200 ok");

},1000);

});
}

async function sequentialtest()
{

console.log("Starting of the test");
let start=Date.now();


let r1=await apiCall ("Login");
console.log(r1);

let r2=await apiCall ("Dashboard");
console.log(r2);

let r3=await apiCall ("Report");
console.log(r3);


console.log("Time: ~" + (Date.now() - start) + "ms");

}

sequentialtest();