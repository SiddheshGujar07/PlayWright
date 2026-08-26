let num =[5,3,7,2,9,1];
let max = num[0];
for (let i = 1; i < num.length; i++) {
    if (num[i] > max) {
        max = num[i];
    }
}
console.log(max);