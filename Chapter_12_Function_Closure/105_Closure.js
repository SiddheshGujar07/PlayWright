function startBrowser()
{

let name="edge";
}

function installBrowser()
{
    console.log(name); // ❌ ReferenceError — not accessible outside
    let fail=true;
    if(fail)
    {
        console.log('Failed'); // ✅ can access local
    }
return installBrowser;

}

const runTc=startBrowser(); // ❌ ReferenceError — not accessible outside it is a inner function

runTc()