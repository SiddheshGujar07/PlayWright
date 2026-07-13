# Identifier and Literal in JavaScript

## 1. What is an Identifier?
An identifier is the name given to variables, functions, classes, objects, or other user-defined elements in JavaScript.

It is used so that the programmer can refer to a value later in the code.

### Example
```javascript
let name = "Alice";
```

Here:
- `let` is a keyword
- `name` is an identifier
- `"Alice"` is a string value

### Rules for Identifiers
An identifier must follow these rules:
- It can contain letters, digits, underscore `_`, and dollar sign `$`
- It must not start with a digit
- It cannot be a reserved keyword like `let`, `const`, `if`, `function`, etc.
- JavaScript is case-sensitive, so `Name` and `name` are different

### Examples of valid identifiers
```javascript
let firstName;
let _age;
let $price;
let total1;
```

### Examples of invalid identifiers
```javascript
let 1name;      // starts with a digit
let let;        // reserved keyword
let my-name;    // hyphen is not allowed
```

---

## 2. What is a Literal?
A literal is a fixed value written directly in the source code.

It represents data itself, such as numbers, strings, booleans, arrays, objects, etc.

### Example
```javascript
let age = 25;
let name = "John";
let isActive = true;
```

Here:
- `25` is a numeric literal
- `"John"` is a string literal
- `true` is a boolean literal

---

## 3. Types of Literals in JavaScript

### 1. Numeric Literal
Used for numbers.

```javascript
let x = 10;
let y = 3.14;
```

### 2. String Literal
Used for text values.

```javascript
let message = "Hello JavaScript";
let singleQuote = 'Welcome';
```

### 3. Boolean Literal
Used for true/false values.

```javascript
let isReady = true;
let isDone = false;
```

### 4. Null Literal
Represents no value.

```javascript
let data = null;
```

### 5. Array Literal
Used to define an array.

```javascript
let colors = ["red", "green", "blue"];
```

### 6. Object Literal
Used to define an object.

```javascript
let person = { name: "Alice", age: 20 };
```

### 7. RegExp Literal
Used to define regular expressions.

```javascript
let pattern = /abc/;
```

---

## 4. Difference Between Identifier and Literal

| Term | Meaning | Example |
|---|---|---|
| Identifier | Name given to a variable, function, or object | `name`, `age`, `user1` |
| Literal | Fixed value written directly in code | `10`, `"Hello"`, `true` |

### Simple explanation
- An identifier is a name.
- A literal is a value.

### Example
```javascript
let age = 25;
```

- `age` is an identifier
- `25` is a literal

---

## 5. Important Note
Identifiers are used to store or refer to values, while literals are the actual values themselves.

So:
- Identifier = container name
- Literal = actual data

---

## 6. Summary
- An identifier is a name used for variables, functions, etc.
- A literal is a direct value written in the code.
- Examples of literals include numbers, strings, booleans, arrays, and objects.

---

## 7. Example Program
```javascript
let name = "Rahul";   // identifier: name, literal: "Rahul"
let age = 21;         // identifier: age, literal: 21
let isStudent = true; // identifier: isStudent, literal: true

console.log(name);
console.log(age);
console.log(isStudent);
```
