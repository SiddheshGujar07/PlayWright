
///Not depending on other test Cases

function apiCall(name) {
    return new Promise(function (resolve) {
        setTimeout(function () {
            resolve(name + ": 200 OK");
        }, 1000);
    });
}

async function paralleltest()
{
console.log("Starting of the test");
let start=Date.now();

let [r1,r2,r3]=await Promise.all([

apiCall("Auth Service"),
apiCall("User Service"),
apiCall("Payment Service")

]);

console.log(r1);
console.log(r2);
console.log(r3);

}
paralleltest();

