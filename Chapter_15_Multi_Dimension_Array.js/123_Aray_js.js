// let grid=
// [
//   [1,2,3],
//   [4,5,6],
//   [7,8,9],  
// ]

// // console.log(grid[0][0]);
// // console.log(grid[2][1]);
// // console.log(grid[1][2]);


// // grid[0][0]=99;
// // console.log(grid);

// console.log(grid.length)
// console.log(grid[grid.length - 1][grid[0].length - 1]);
// console.log(grid[2][2]);
let testMatrix = [
    ["login", "pass", 200],
    ["checkout", "fail", 404],
    ["search", "pass", 180]
];

for (let i=0;i<3;i++)
{
 for (let j=0;j<3;j++)
 {

    process.stdout.write(testMatrix[i][j]+" ");
 }
 console.log("");



}
console.log(" --------- ");

for (let row of testMatrix) {
    for (let cell of row) {
        process.stdout.write(cell + " ")
    }
    console.log();
}
console.log(" --------- ");

// forEach
testMatrix.forEach(row => {
    row.forEach(cell => process.stdout.write(cell + " "));
    console.log();
});

console.log(" --------- "); 