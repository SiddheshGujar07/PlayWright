let browser = ["Chrome", "Firefox", "Edge", "Safari", "Opera", "Brave"];
console.log(browser.length);

browser.pop();
console.log(browser);

for (let i = 0; i < browser.length; i++) {
    console.log(browser[i]);

if (browser[i] === "Opera") {
        console.log("Opera is not working in Automation Testing");

}
}