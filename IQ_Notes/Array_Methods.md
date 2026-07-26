# JavaScript Array Methods - Complete Reference

## Array Manipulation Methods

| Method | Syntax | Description | Returns | Mutates Original |
|--------|--------|-------------|---------|-----------------|
| **push()** | `array.push(item1, item2, ...)` | Adds one or more elements to the end | New length | ✅ Yes |
| **pop()** | `array.pop()` | Removes the last element | Removed element | ✅ Yes |
| **shift()** | `array.shift()` | Removes the first element | Removed element | ✅ Yes |
| **unshift()** | `array.unshift(item1, item2, ...)` | Adds elements to the beginning | New length | ✅ Yes |
| **splice()** | `array.splice(start, deleteCount, item1, ...)` | Adds/removes elements at any position | Array of deleted elements | ✅ Yes |
| **slice()** | `array.slice(start, end)` | Returns a shallow copy of a portion | New array (copy) | ❌ No |
| **concat()** | `array.concat(array2, array3, ...)` | Merges arrays | New merged array | ❌ No |
| **reverse()** | `array.reverse()` | Reverses the array order | Reversed array | ✅ Yes |
| **sort()** | `array.sort(compareFunction)` | Sorts the array | Sorted array | ✅ Yes |
| **fill()** | `array.fill(value, start, end)` | Fills all elements with a static value | Modified array | ✅ Yes |
| **copyWithin()** | `array.copyWithin(target, start, end)` | Copies part of array to another location | Modified array | ✅ Yes |

## Array Searching & Finding Methods

| Method | Syntax | Description | Returns | Notes |
|--------|--------|-------------|---------|-------|
| **indexOf()** | `array.indexOf(searchElement, fromIndex)` | Finds first index of element | Index or -1 if not found | Uses strict equality (===) |
| **lastIndexOf()** | `array.lastIndexOf(searchElement, fromIndex)` | Finds last index of element | Index or -1 if not found | Searches from end |
| **includes()** | `array.includes(searchElement, fromIndex)` | Checks if array contains element | true or false | Returns boolean |
| **find()** | `array.find((element, index, array) => {...})` | Returns first element matching condition | Element or undefined | Uses callback function |
| **findIndex()** | `array.findIndex((element, index, array) => {...})` | Returns index of first matching element | Index or -1 if not found | Uses callback function |
| **some()** | `array.some((element, index, array) => {...})` | Checks if any element matches condition | true or false | Returns boolean |
| **every()** | `array.every((element, index, array) => {...})` | Checks if all elements match condition | true or false | Returns boolean |

## Array Iteration Methods

| Method | Syntax | Description | Returns | Mutates |
|--------|--------|-------------|---------|---------|
| **forEach()** | `array.forEach((element, index, array) => {...})` | Executes function for each element | undefined | ❌ No |
| **map()** | `array.map((element, index, array) => {...})` | Creates new array with transformed elements | New array | ❌ No |
| **filter()** | `array.filter((element, index, array) => {...})` | Creates new array with filtered elements | New array | ❌ No |
| **reduce()** | `array.reduce((accumulator, current, index, array) => {...}, initialValue)` | Reduces array to single value | Single value | ❌ No |
| **reduceRight()** | `array.reduceRight((accumulator, current, index, array) => {...}, initialValue)` | Reduces from right to left | Single value | ❌ No |
| **flatMap()** | `array.flatMap((element, index, array) => {...})` | Maps then flattens result | New array | ❌ No |
| **flat()** | `array.flat(depth)` | Flattens nested arrays | New flattened array | ❌ No |

## Array Information Methods

| Method | Syntax | Description | Returns |
|--------|--------|-------------|---------|
| **length** | `array.length` | Gets or sets the length of array | Number |
| **entries()** | `array.entries()` | Returns iterator of [index, element] pairs | Iterator |
| **keys()** | `array.keys()` | Returns iterator of array indices | Iterator |
| **values()** | `array.values()` | Returns iterator of array values | Iterator |
| **toString()** | `array.toString()` | Converts array to string | String |
| **join()** | `array.join(separator)` | Joins elements into string with separator | String |

---

## Practical Examples

### 1. Finding Maximum Value (from your Practice.js)
```javascript
let num = [5, 3, 7, 2, 9, 1];
let max = num[0];
for (let i = 1; i < num.length; i++) {
    if (num[i] > max) {
        max = num[i];
    }
}
console.log(max); // Output: 9

// Alternative using Math.max() and spread operator
let max2 = Math.max(...num);
console.log(max2); // Output: 9

// Alternative using reduce()
let max3 = num.reduce((max, current) => current > max ? current : max);
console.log(max3); // Output: 9
```

### 2. Filtering Elements
```javascript
let numbers = [1, 2, 3, 4, 5, 6];
let evens = numbers.filter(n => n % 2 === 0);
console.log(evens); // Output: [2, 4, 6]
```

### 3. Transforming Elements
```javascript
let numbers = [1, 2, 3, 4, 5];
let squared = numbers.map(n => n * n);
console.log(squared); // Output: [1, 4, 9, 16, 25]
```

### 4. Summing Array Elements
```javascript
let numbers = [1, 2, 3, 4, 5];
let sum = numbers.reduce((total, num) => total + num, 0);
console.log(sum); // Output: 15
```

### 5. Searching for Elements
```javascript
let fruits = ['apple', 'banana', 'cherry', 'date'];

// Check if element exists
console.log(fruits.includes('banana')); // Output: true

// Find element matching condition
let result = fruits.find(fruit => fruit.length > 5);
console.log(result); // Output: 'banana' or 'cherry'

// Find index
let index = fruits.indexOf('cherry');
console.log(index); // Output: 2
```

### 6. Sorting Arrays
```javascript
let numbers = [5, 3, 7, 2, 9, 1];
numbers.sort((a, b) => a - b);
console.log(numbers); // Output: [1, 2, 3, 5, 7, 9]

let words = ['zebra', 'apple', 'banana'];
words.sort();
console.log(words); // Output: ['apple', 'banana', 'zebra']
```

### 7. Flattening Arrays
```javascript
let nested = [1, [2, 3], [4, [5, 6]]];
let flat1 = nested.flat();
console.log(flat1); // Output: [1, 2, 3, 4, [5, 6]]

let flat2 = nested.flat(2);
console.log(flat2); // Output: [1, 2, 3, 4, 5, 6]
```

### 8. Combining Map and Filter
```javascript
let numbers = [1, 2, 3, 4, 5, 6];
let result = numbers
    .filter(n => n % 2 === 0)      // [2, 4, 6]
    .map(n => n * n);               // [4, 16, 36]
console.log(result); // Output: [4, 16, 36]
```

---

## Key Points to Remember

| Category | Key Concepts |
|----------|--------------|
| **Mutating** | Methods like push(), pop(), sort(), reverse() modify the original array |
| **Non-mutating** | Methods like map(), filter(), slice() create new arrays without changing original |
| **Callbacks** | map(), filter(), reduce(), forEach(), find() use callback functions |
| **Parameters** | Callbacks typically receive (element, index, array) as parameters |
| **Performance** | Consider array size when choosing between methods (reduce vs loop) |
| **Chaining** | Array methods can be chained: array.filter().map().reduce() |

