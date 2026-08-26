// let scores = [
//     [85, 90, 78],   // student 0 , 253
//     [60, 45, 70],   // student 1,  175
//     [95, 88, 92]    // student 2, 275
// ];

// let rowsums=scores.map(row=>row.reduce((a,b)=>a+b));//Addition of one row
// console.log(rowsums);

let suiteResults = [
    ["login-pass", "register-pass", "logout-pass"],  // Auth suite
    ["search-pass", "filter-fail", "sort-pass"],  // Search suite
    ["checkout-fail", "payment-fail", "confirm-pass"]   // Payment suite
];

for (let i=0;i<suiteResults.length;i++)
{

for (let j=0;j<suiteResults[i].length;j++)//i is using for row index.
{

   if (suiteResults[i][j].includes("fail"))
   {

   console.log(suiteResults[i][j]);     
   }


else if (suiteResults[i][j].includes("pass"))
{
console.log(suiteResults[i][j]); 

}




}












}
