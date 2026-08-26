let url="https://app.vwo.com?app=siddhesh";
console.log(url.replace(/app/g, "qa"));

//Splitting & Joining
"pass,fail,skip".split(",")
console.log("pass,fail,skip".split(","));
"siddhesh".split("")
console.log("siddhesh".split(""));

//Template literal (joining with format)
 let parts=["2024","03","07"];
 let date=parts.join("-");
 console.log(date);