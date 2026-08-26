
// && -> AND Gate//True*True=True and Remaining is false
// || -> OR Gate//False*False=False and Remaining is True.



let a=true;
let b=false;

console.log(a && b);  //false
console.log(a&&a);//true
console.log(a || b);  //true
console.log( b|| b);//
console.log(!a);      //false
console.log(!b);      //true
console.log(a && !b); //true    