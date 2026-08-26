function getStatus(code) {
    if (code >= 200 && code < 300) {
        return "Success";
    } else if (code >= 400 && code < 500) {
        return "client error";
    } else if (code >= 500) {
        return "server error";
    } else {
        return "unknown";
    }
}

getStatus(200); 
getStatus(404);
getStatus(500);
getstatus(200); // Output: "Success"
getstatus(404);
getstatus(500); 

//Return nothing → undefined

function logTest(name)
{
    console.log(`Running: ${name}`);

    // No return statement, so the function returns undefined
}

logTest("Test 1"); // Output: "Running: Test 1"

function aaa()
{
return [1,2,3,4,5];


}


