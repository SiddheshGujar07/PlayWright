    // for (let i = 1; i <= 1; i++) 
    //     {
    //         for (let j = 1; j <= i; j++)
    //         {
    //             console.log("*");
    //         }
    //         console.log("\n");

    //     }

//     for (let i = 1; i <= 5; i++) {
//     for (let j = 1; j <= i; j++) {
//         process.stdout.write("*");
//     }
//     process.stdout.write("\n");
// }


    for (let i = 1; i <= n; i++) 
    {
    for (let j = 1; j <= i; j++) 
    {
        process.stdout.write("*");
    }

if (i<n)
{

    process.stdout.write("/n");
}
    }

sayHi();
const sayHi = function() {
  console.log("Hi");
};
    
