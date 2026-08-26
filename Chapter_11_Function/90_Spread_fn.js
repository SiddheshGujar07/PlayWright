function add(x, y, z) {
  return x + y + z;
} 

let numbers = [1, 2, 3,7,8,9,10];

console.log(add(...numbers)); // Output: 6

//....

function hasError(...codes) {
  return codes.some (c=>c >= 400) ///some means atleast one element is true
}
 
let responsecode=[200,300,400,500];
let responsecode2=[200,300,400,500,600];

hasError(...responsecode); // Output: false 