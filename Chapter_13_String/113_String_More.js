let str="  Hello, World!  ";
console.log(str.toUpperCase());
console.log(str.toLowerCase());

//Remove whitespace so we are using trim method

console.log(str.trim());

str.trimStart();
str.trimEnd();

//Replace

let msg = "Test: FAIL. Retry: FAIL.";
msg.replace("FAIL","PASS");
msg.replaceAll("FAIL", "PASS");
msg.replace(/FAIL/g, "PASS"); // replace all with Regex

// Concatenation

console.log("Hello"+""+"World");
"Hello".concat(" ", "World");

console.log("Hello".concat(" ", "World"));


