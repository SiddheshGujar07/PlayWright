# Difference Between null and undefined in JavaScript

## 1. Definition
- `undefined` means a variable has been declared but has no value assigned yet.
- `null` means a variable is intentionally assigned no value.

## 2. Simple Meaning
- `undefined` = value is not assigned
- `null` = value is intentionally empty

## 3. Examples
```javascript
let a;
console.log(a);      // undefined

let b = null;
console.log(b);      // null
```

## 4. Key Difference
| Feature | undefined | null |
|---|---|---|
| Meaning | Variable declared but no value | Intentionally empty value |
| Assigned by JavaScript | Yes | No, it is assigned by programmer |
| Type | `undefined` | `object` |
| Example | `let x;` | `let x = null;` |

## 5. Important Note
```javascript
console.log(typeof undefined); // "undefined"
console.log(typeof null);      // "object"
```

This is a known JavaScript quirk.

## 6. Summary
- Use `undefined` when a value has not been assigned.
- Use `null` when you want to explicitly show that there is no value.
