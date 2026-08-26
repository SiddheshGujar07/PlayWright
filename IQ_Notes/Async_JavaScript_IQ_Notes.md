# JavaScript Asynchronous Programming — IQ Notes

## Overview

Asynchronous JavaScript allows a program to start a time-consuming operation—such as an API request, timer, file operation, or browser action—without blocking all other JavaScript execution.

JavaScript uses the **event loop** to manage asynchronous work. Promises provide a standard way to represent the eventual success or failure of an operation.

---

## 1. `async`

The `async` keyword is placed before a function declaration or expression. It makes the function return a **Promise automatically**.

```javascript
async function sayHello() {
    return "Hello, QA!";
}

sayHello().then(message => {
    console.log(message);
});
```

### Output

```text
Hello, QA!
```

### Important points

- An `async` function always returns a Promise.
- A returned value becomes a fulfilled Promise.
- An exception inside an `async` function becomes a rejected Promise.
- `async` is commonly used together with `await`.

```javascript
async function getNumber() {
    return 10;
}

getNumber().then(number => console.log(number));
```

---

## 2. `await`

The `await` keyword pauses execution inside an `async` function until a Promise settles. It then returns the fulfilled value of that Promise.

```javascript
async function getStatus() {
    const status = await Promise.resolve(200);
    console.log("Status code:", status);
}

getStatus();
```

### Output

```text
Status code: 200
```

### Handling errors with `await`

Use `try...catch` to handle a rejected Promise.

```javascript
async function riskyTest() {
    try {
        const data = await Promise.reject("Element not found");
        console.log(data);
    } catch (error) {
        console.log("Test failed:", error);
    }
}

riskyTest();
```

### Output

```text
Test failed: Element not found
```

### Important points

- `await` normally works inside an `async` function.
- It pauses only the current async function, not the entire JavaScript program.
- It makes asynchronous code look similar to synchronous code.
- Use `try...catch` for rejected Promises.

---

## 3. `Promise.all()`

`Promise.all()` runs multiple asynchronous operations concurrently and waits for all of them to fulfill.

```javascript
async function runTests() {
    const results = await Promise.all([
        Promise.resolve("Login test passed"),
        Promise.resolve("Search test passed"),
        Promise.resolve("Logout test passed")
    ]);

    console.log(results);
}

runTests();
```

### Output

```text
[
  "Login test passed",
  "Search test passed",
  "Logout test passed"
]
```

### Important points

- The result is an array in the same order as the input Promises.
- It fulfills only when every Promise fulfills.
- It rejects when any one Promise rejects.
- Other operations may still continue after one Promise rejects.
- It is useful when all results are required.

```javascript
async function loadData() {
    try {
        const responses = await Promise.all([
            fetch("/users"),
            fetch("/products")
        ]);

        console.log("Both requests completed", responses);
    } catch (error) {
        console.log("At least one request failed", error);
    }
}
```

---

## 4. `Promise.race()`

`Promise.race()` settles as soon as the first input Promise settles. The first Promise may fulfill or reject.

```javascript
const fastTask = new Promise(resolve => {
    setTimeout(() => resolve("Fast task completed"), 1000);
});

const slowTask = new Promise(resolve => {
    setTimeout(() => resolve("Slow task completed"), 3000);
});

Promise.race([fastTask, slowTask]).then(result => {
    console.log(result);
});
```

### Output after approximately one second

```text
Fast task completed
```

### Timeout example

```javascript
function timeout(milliseconds) {
    return new Promise((_, reject) => {
        setTimeout(() => reject("Request timed out"), milliseconds);
    });
}

Promise.race([
    fetch("/api/data"),
    timeout(5000)
])
    .then(response => console.log(response))
    .catch(error => console.log(error));
```

### Important points

- The first settled Promise determines the result.
- A fast rejection causes the returned Promise to reject.
- `Promise.race()` does not automatically cancel slower operations.
- It is useful for timeouts and choosing the fastest result.

---

## 5. `new Promise`

`new Promise()` creates a Promise manually. Its executor function receives two functions:

- `resolve(value)` — marks the operation as successful.
- `reject(reason)` — marks the operation as failed.

```javascript
const myPromise = new Promise((resolve, reject) => {
    const success = true;

    if (success) {
        resolve("Operation successful");
    } else {
        reject("Operation failed");
    }
});

myPromise
    .then(result => console.log(result))
    .catch(error => console.log(error));
```

### Output

```text
Operation successful
```

### Asynchronous Promise example

```javascript
function wait(milliseconds) {
    return new Promise(resolve => {
        setTimeout(() => resolve("Wait completed"), milliseconds);
    });
}

async function testWait() {
    const message = await wait(1000);
    console.log(message);
}

testWait();
```

### Promise states

1. **Pending** — the operation is still running.
2. **Fulfilled** — the operation completed successfully.
3. **Rejected** — the operation failed.

### Best practice

Do not wrap an existing Promise in `new Promise()` unnecessarily. Create a new Promise mainly when converting callback-based or other non-Promise APIs into Promise-based APIs.

---

## 6. Callback

A callback is a function passed as an argument to another function. The receiving function calls it later, usually after an operation completes.

```javascript
function greetUser(name, callback) {
    console.log("Hello, " + name);
    callback();
}

greetUser("QA Engineer", function () {
    console.log("Callback executed");
});
```

### Output

```text
Hello, QA Engineer
Callback executed
```

### Asynchronous callback example

```javascript
setTimeout(function () {
    console.log("This message runs after two seconds");
}, 2000);
```

### Callback error handling

A traditional Node.js callback often follows the error-first pattern:

```javascript
function performTask(callback) {
    const error = null;
    const result = "Task completed";
    callback(error, result);
}

performTask((error, result) => {
    if (error) {
        console.log("Error:", error);
        return;
    }

    console.log(result);
});
```

### Callback hell

Nested callbacks can become difficult to read and maintain. Promises and `async`/`await` are commonly used to improve readability and error handling.

---

## Execution Order Example

```javascript
console.log("A");

async function test() {
    console.log("B");
    await Promise.resolve();
    console.log("C");
}

test();
console.log("D");
```

### Output

```text
A
B
D
C
```

### Why?

`A` prints first. The function then prints `B`. When execution reaches `await`, the remaining part of `test()` is placed in the microtask queue. The main code continues, so `D` prints before `C`.

---

## Comparison Summary

| Feature | Purpose | Failure behavior |
|---|---|---|
| `async` | Makes a function return a Promise | Function errors reject the Promise |
| `await` | Waits for a Promise inside async code | Throws when the awaited Promise rejects |
| `Promise.all()` | Waits for all Promises | Rejects if any input Promise rejects |
| `Promise.race()` | Uses the first settled Promise | Follows the first fulfillment or rejection |
| `new Promise()` | Creates a Promise manually | Controlled with `resolve` and `reject` |
| Callback | Calls a function after an operation | Error handling must be designed manually |

---

## Browser Automation Example

```javascript
async function loginTest(page) {
    await page.goto("https://example.com/login");
    await page.locator("#username").fill("tester");
    await page.locator("#password").fill("password");
    await page.locator("button[type='submit']").click();

    await Promise.all([
        page.waitForLoadState("networkidle"),
        page.locator("text=Dashboard").waitFor()
    ]);

    console.log("Login test completed");
}
```

In Playwright, methods such as `goto()`, `click()`, `fill()`, and `waitFor()` return Promises, so they are normally used with `await`.

> Use test credentials and an approved test environment. Never store real passwords in source code.

---

## Quick Interview Answers

1. **What does `async` do?**  
   It makes a function return a Promise.

2. **What does `await` do?**  
   It waits for a Promise result inside an async function.

3. **When should I use `Promise.all()`?**  
   When multiple operations can run together and all results are needed.

4. **When should I use `Promise.race()`?**  
   When the first completed or failed operation should determine the result, such as a timeout.

5. **Why use `new Promise()`?**  
   To create a Promise manually, especially when adapting callback-based APIs.

6. **What is a callback?**  
   A function passed to another function to be executed later.
