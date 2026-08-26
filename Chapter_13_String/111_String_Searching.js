// Searching & Checking

let url = "https://staging.vwo.com/api/login?retry=true";

//includes

url.includes("stagging");
url.includes("production");

// startsWith / endsWith
console.log(url.startsWith("https"));
console.log(url.startsWith("http://")); 
console.log(url.endsWith("true")); 


// indexOf / lastIndexOf
console.log(url.indexOf("a"));
console.log(url.lastIndexOf("a"));
console.log(url.indexOf("nothere"));

// ASCII -> A -> 65