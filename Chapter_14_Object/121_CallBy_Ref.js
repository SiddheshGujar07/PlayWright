// Primitive data types - call by value
// Primitive, number, string, boolean, null, undefined
//Call ny ref

let a = 10;
let b = a;
b=99;
console.log(a);
console.log(b);//Primitive data type it will not chaange.
a=90;
console.log(a);
console.log(b);


console.log("-------------");
// Objects — the reference value is copied, so both variables point to the same object.
// Reference - object, array, function

let obj1={status:"pass"};

let obj2=obj1;
obj2.val="fail";

console.log(obj1);


let obj3={Maths:55,English:45};

let obj4=obj3;
obj3.English=67;

console.log(obj3);

console.log(obj4);
