let isCI = true;
let browserMode = isCI ? "headless" : "headed";
console.log("Launching browser in:", browserMode, "mode");// output: Launching browser in: headless mode
///

let responseTime = 850;
let requiredSLA = 1000;
let isSLAmet = responseTime <= requiredSLA ? "SLA Met" : "SLA Breached";
console.log(isSLAmet); // output: SLA Met