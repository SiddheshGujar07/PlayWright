//Extracting Strings

let str="Login_Test_Pass_001";

//slice(start,end)— negative indexes supported ( start, end-1))

console.log(str.slice(0,5));//Login
console.log(str.slice(11));//Pass_001;
console.log(str.slice(-1));

let testnumber=str.slice(-3);
console.log(testnumber);

//substring (start,end)-no negatives (treats as 0)
str.substring(6,10);

//at() for single chars
str.at(0);//L
str.at(-1); //'1'
