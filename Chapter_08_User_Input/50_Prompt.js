// 1. prompt-sync

// This imports the prompt-sync package so that we can take input from the user in Node.js.

// require("prompt-sync") → loads the package.
// () → initializes it.
// prompt → stores the function we will use to take input.

const prompt=require ("prompt-sync")();
let num=Number(prompt("Enter a number:"));
if (num%2===0)
{

console.log(num,"is Even");


}
else
{

console.log(num,"is Odd");

}