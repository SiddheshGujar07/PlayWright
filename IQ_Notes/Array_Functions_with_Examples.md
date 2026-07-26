# Array Functions with Practical Examples

## 1. **push()** - Add Elements to End

### What it does:
Adds one or more elements to the end of an array and returns the new length.

### Example with Explanation:
```javascript
let fruits = ['apple', 'banana'];
console.log("Original array:", fruits);

let newLength = fruits.push('cherry');
console.log("After push:", fruits);           // ['apple', 'banana', 'cherry']
console.log("New length:", newLength);         // 3

// Can add multiple elements at once
fruits.push('date', 'elderberry');
console.log("After multiple push:", fruits);  // ['apple', 'banana', 'cherry', 'date', 'elderberry']
```

**Key Point:** This MUTATES the original array. Returns the new length, not the array itself.

---

## 2. **pop()** - Remove Last Element

### What it does:
Removes and returns the last element from an array.

### Example with Explanation:
```javascript
let numbers = [10, 20, 30, 40, 50];
console.log("Original array:", numbers);      // [10, 20, 30, 40, 50]

let removed = numbers.pop();
console.log("Removed element:", removed);      // 50
console.log("Array after pop:", numbers);      // [10, 20, 30, 40]

// Removing from empty array returns undefined
let empty = [];
console.log(empty.pop());                      // undefined
```

**Key Point:** This MUTATES the original array. Returns the removed element.

---

## 3. **shift()** - Remove First Element

### What it does:
Removes and returns the first element from an array. All other elements shift down one position.

### Example with Explanation:
```javascript
let queue = ['John', 'Sarah', 'Mike', 'Lisa'];
console.log("Queue:", queue);

let firstPerson = queue.shift();
console.log("First person served:", firstPerson);  // 'John'
console.log("Updated queue:", queue);              // ['Sarah', 'Mike', 'Lisa']

// Removing from empty array returns undefined
let empty = [];
console.log(empty.shift());                        // undefined
```

**Key Point:** This MUTATES the original array. Good for queue data structure.

---

## 4. **unshift()** - Add Elements to Beginning

### What it does:
Adds one or more elements to the beginning of an array and returns the new length.

### Example with Explanation:
```javascript
let tasks = ['Task 2', 'Task 3'];
console.log("Original tasks:", tasks);

let newLength = tasks.unshift('Task 1');
console.log("After unshift:", tasks);          // ['Task 1', 'Task 2', 'Task 3']
console.log("New length:", newLength);         // 3

// Add multiple elements
tasks.unshift('Urgent Task', 'High Priority');
console.log("After multiple unshift:", tasks); 
// ['Urgent Task', 'High Priority', 'Task 1', 'Task 2', 'Task 3']
```

**Key Point:** This MUTATES the original array. More expensive than push() - shifts all elements.

---

## 5. **slice()** - Create a Copy/Portion

### What it does:
Returns a shallow copy of a portion of an array without modifying the original.

### Example with Explanation:
```javascript
let originalArray = ['a', 'b', 'c', 'd', 'e', 'f'];
console.log("Original:", originalArray);

// Copy middle elements (indices 2 to 4)
let portion1 = originalArray.slice(2, 5);
console.log("slice(2, 5):", portion1);        // ['c', 'd', 'e']

// Copy from index 3 to end
let portion2 = originalArray.slice(3);
console.log("slice(3):", portion2);           // ['d', 'e', 'f']

// Copy last 2 elements
let portion3 = originalArray.slice(-2);
console.log("slice(-2):", portion3);          // ['e', 'f']

// Create complete copy
let copy = originalArray.slice();
console.log("Complete copy:", copy);          // ['a', 'b', 'c', 'd', 'e', 'f']

// Original remains unchanged
console.log("Original still:", originalArray);
```

**Key Point:** Does NOT mutate original. Great for making copies. Second parameter is EXCLUSIVE.

---

## 6. **splice()** - Add/Remove at Any Position

### What it does:
Adds/removes elements at any position and returns array of removed elements.

### Example with Explanation:
```javascript
let months = ['Jan', 'Feb', 'Mar', 'Apr', 'May'];
console.log("Original:", months);

// Remove 2 elements starting at index 2
let removed = months.splice(2, 2);
console.log("Removed:", removed);             // ['Mar', 'Apr']
console.log("Array after removal:", months);  // ['Jan', 'Feb', 'May']

// Add elements at index 2
months.splice(2, 0, 'March', 'April');
console.log("After adding:", months);         // ['Jan', 'Feb', 'March', 'April', 'May']

// Replace elements (remove 1, add 2)
months.splice(1, 1, 'February', 'Feb Extra');
console.log("After replacement:", months);
// ['Jan', 'February', 'Feb Extra', 'March', 'April', 'May']
```

**Key Point:** This MUTATES the original array. Very powerful for modifications. Returns removed elements.

---

## 7. **concat()** - Merge Arrays

### What it does:
Combines two or more arrays and returns a new array without modifying originals.

### Example with Explanation:
```javascript
let team1 = ['Alice', 'Bob'];
let team2 = ['Charlie', 'Diana'];
let team3 = ['Eve'];

console.log("Team 1:", team1);
console.log("Team 2:", team2);

// Merge two arrays
let allTeam = team1.concat(team2);
console.log("Merged teams:", allTeam);        // ['Alice', 'Bob', 'Charlie', 'Diana']

// Merge multiple arrays
let everyone = team1.concat(team2, team3);
console.log("Everyone:", everyone);           // ['Alice', 'Bob', 'Charlie', 'Diana', 'Eve']

// Add individual elements while concatenating
let withManagers = team1.concat(['Manager1'], team2, ['Manager2']);
console.log("With managers:", withManagers);
// ['Alice', 'Bob', 'Manager1', 'Charlie', 'Diana', 'Manager2']

// Original arrays remain unchanged
console.log("Team 1 still:", team1);
```

**Key Point:** Does NOT mutate originals. Returns new array. Can concatenate arrays and individual values.

---

## 8. **join()** - Convert to String

### What it does:
Joins all array elements into a single string with a separator.

### Example with Explanation:
```javascript
let words = ['Hello', 'World', 'from', 'JavaScript'];
console.log("Array:", words);

// Default separator is comma
let result1 = words.join();
console.log("Default join():", result1);      // 'Hello,World,from,JavaScript'

// Custom separator - space
let result2 = words.join(' ');
console.log("With space:", result2);          // 'Hello World from JavaScript'

// Custom separator - hyphen
let result3 = words.join('-');
console.log("With hyphen:", result3);         // 'Hello-World-from-JavaScript'

// Creating CSV format
let data = ['John', 'Doe', 25, 'Developer'];
let csv = data.join(',');
console.log("CSV format:", csv);              // 'John,Doe,25,Developer'

// Empty separator - concatenate
let result4 = words.join('');
console.log("No separator:", result4);        // 'HelloWorldfromJavaScript'
```

**Key Point:** Does NOT mutate array. Returns string. Great for formatting output.

---

## 9. **reverse()** - Reverse Order

### What it does:
Reverses the order of elements in an array in place.

### Example with Explanation:
```javascript
let numbers = [1, 2, 3, 4, 5];
console.log("Original:", numbers);            // [1, 2, 3, 4, 5]

// Reverse the array
numbers.reverse();
console.log("After reverse:", numbers);       // [5, 4, 3, 2, 1]
console.log("Array modified:", numbers);      // Still [5, 4, 3, 2, 1]

// For words
let words = ['a', 'b', 'c', 'd'];
words.reverse();
console.log("Reversed words:", words);        // ['d', 'c', 'b', 'a']

// Create a palindrome checker
let userInput = ['r', 'a', 'c', 'e', 'c', 'a', 'r'];
let reversed = userInput.slice().reverse();
let isPalindrome = JSON.stringify(userInput) === JSON.stringify(reversed);
console.log("Is palindrome?", isPalindrome);  // true
```

**Key Point:** This MUTATES the original array. Returns the reversed array (same reference).

---

## 10. **sort()** - Sort Elements

### What it does:
Sorts the elements of an array in place using a comparison function.

### Example with Explanation:
```javascript
// Sorting numbers
let numbers = [40, 15, 3, 25, 100];
console.log("Original numbers:", numbers);    // [40, 15, 3, 25, 100]

// Default sort (converts to strings) - WRONG for numbers!
numbers.sort();
console.log("Default sort():", numbers);      // [100, 15, 25, 3, 40] ❌ Wrong!

// Correct numeric sort
numbers = [40, 15, 3, 25, 100];
numbers.sort((a, b) => a - b);
console.log("Ascending sort:", numbers);      // [3, 15, 25, 40, 100] ✅ Correct

// Descending sort
numbers.sort((a, b) => b - a);
console.log("Descending sort:", numbers);     // [100, 40, 25, 15, 3]

// Sorting strings
let fruits = ['Banana', 'Apple', 'Cherry', 'Date'];
fruits.sort();
console.log("Sorted fruits:", fruits);        // ['Apple', 'Banana', 'Cherry', 'Date']

// Sorting objects
let students = [
    { name: 'John', score: 85 },
    { name: 'Sarah', score: 92 },
    { name: 'Mike', score: 78 }
];

// Sort by score descending
students.sort((a, b) => b.score - a.score);
console.log("Sorted by score:", students);
// [{ name: 'Sarah', score: 92 }, { name: 'John', score: 85 }, { name: 'Mike', score: 78 }]
```

**Key Point:** This MUTATES the original array. Comparison function: negative = a before b, positive = b before a.

---

## 11. **map()** - Transform Each Element

### What it does:
Creates a new array by applying a function to each element.

### Example with Explanation:
```javascript
let numbers = [1, 2, 3, 4, 5];
console.log("Original:", numbers);

// Double each number
let doubled = numbers.map(num => num * 2);
console.log("Doubled:", doubled);             // [2, 4, 6, 8, 10]

// Extract property from objects
let users = [
    { id: 1, name: 'Alice', age: 25 },
    { id: 2, name: 'Bob', age: 30 },
    { id: 3, name: 'Charlie', age: 28 }
];

let names = users.map(user => user.name);
console.log("Names only:", names);            // ['Alice', 'Bob', 'Charlie']

// Convert strings to numbers
let stringNumbers = ['10', '20', '30'];
let actualNumbers = stringNumbers.map(Number);
console.log("Converted:", actualNumbers);     // [10, 20, 30]

// Using index in map
let result = numbers.map((num, index) => `Index ${index}: ${num}`);
console.log("With index:", result);
// ['Index 0: 1', 'Index 1: 2', 'Index 2: 3', 'Index 3: 4', 'Index 4: 5']

// Original array unchanged
console.log("Original still:", numbers);
```

**Key Point:** Does NOT mutate original. Returns new array same length. Great for transformations.

---

## 12. **filter()** - Keep Matching Elements

### What it does:
Creates a new array with elements that pass a test function.

### Example with Explanation:
```javascript
let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
console.log("Original:", numbers);

// Get only even numbers
let evens = numbers.filter(num => num % 2 === 0);
console.log("Even numbers:", evens);          // [2, 4, 6, 8, 10]

// Get only odd numbers
let odds = numbers.filter(num => num % 2 !== 0);
console.log("Odd numbers:", odds);            // [1, 3, 5, 7, 9]

// Filter objects
let products = [
    { name: 'Laptop', price: 1000, inStock: true },
    { name: 'Mouse', price: 25, inStock: false },
    { name: 'Keyboard', price: 75, inStock: true },
    { name: 'Monitor', price: 300, inStock: true }
];

// Get products in stock
let inStock = products.filter(product => product.inStock);
console.log("In stock:", inStock);
// 3 products with inStock: true

// Get affordable products (under $100)
let affordable = products.filter(product => product.price < 100);
console.log("Affordable:", affordable);
// Mouse, Keyboard

// Get products with name starting with 'M'
let startsWithM = products.filter(product => product.name.startsWith('M'));
console.log("Starts with M:", startsWithM);
// Mouse, Monitor
```

**Key Point:** Does NOT mutate original. Returns new array with fewer/equal elements. Great for filtering data.

---

## 13. **reduce()** - Combine to Single Value

### What it does:
Applies a function against an accumulator and each element to reduce to a single value.

### Example with Explanation:
```javascript
let numbers = [10, 20, 30, 40];
console.log("Original:", numbers);

// Sum all numbers
let sum = numbers.reduce((total, num) => total + num, 0);
console.log("Sum:", sum);                     // 100

// Multiply all numbers
let product = numbers.reduce((acc, num) => acc * num, 1);
console.log("Product:", product);             // 240000

// Find maximum (similar to your Practice.js)
let max = numbers.reduce((maxVal, num) => num > maxVal ? num : maxVal);
console.log("Maximum:", max);                 // 40

// Count occurrences
let words = ['apple', 'banana', 'apple', 'cherry', 'apple', 'banana'];
let count = words.reduce((acc, word) => {
    acc[word] = (acc[word] || 0) + 1;
    return acc;
}, {});
console.log("Word count:", count);
// { apple: 3, banana: 2, cherry: 1 }

// Flatten nested array
let nested = [[1, 2], [3, 4], [5, 6]];
let flattened = nested.reduce((acc, arr) => acc.concat(arr), []);
console.log("Flattened:", flattened);         // [1, 2, 3, 4, 5, 6]

// Group by property
let people = [
    { department: 'Sales', name: 'John' },
    { department: 'IT', name: 'Alice' },
    { department: 'Sales', name: 'Bob' },
    { department: 'IT', name: 'Charlie' }
];

let grouped = people.reduce((acc, person) => {
    if (!acc[person.department]) {
        acc[person.department] = [];
    }
    acc[person.department].push(person.name);
    return acc;
}, {});
console.log("Grouped:", grouped);
// { Sales: ['John', 'Bob'], IT: ['Alice', 'Charlie'] }
```

**Key Point:** Does NOT mutate original. Returns single value (any type). Powerful for aggregations.

---

## 14. **find()** - Get First Matching Element

### What it does:
Returns the first element that satisfies a testing function.

### Example with Explanation:
```javascript
let products = [
    { id: 1, name: 'Laptop', price: 1200 },
    { id: 2, name: 'Phone', price: 800 },
    { id: 3, name: 'Tablet', price: 600 },
    { id: 4, name: 'Watch', price: 300 }
];

console.log("Products:", products);

// Find product with id 3
let result1 = products.find(product => product.id === 3);
console.log("Product with id 3:", result1);
// { id: 3, name: 'Tablet', price: 600 }

// Find first expensive product (over $1000)
let result2 = products.find(product => product.price > 1000);
console.log("Expensive product:", result2);
// { id: 1, name: 'Laptop', price: 1200 }

// Find product with specific name
let result3 = products.find(product => product.name === 'Phone');
console.log("Phone:", result3);
// { id: 2, name: 'Phone', price: 800 }

// If not found, returns undefined
let result4 = products.find(product => product.name === 'Camera');
console.log("Camera (not found):", result4);  // undefined

// Using index
let firstExpensive = products.find((product, index) => {
    console.log(`Checking index ${index}`);
    return product.price > 500;
});
console.log("Result:", firstExpensive);
// { id: 1, name: 'Laptop', price: 1200 }
// (stops searching after finding first match)
```

**Key Point:** Does NOT mutate original. Returns first matching element or undefined. Stops after first match.

---

## 15. **includes()** - Check if Element Exists

### What it does:
Determines whether an array includes a certain element, returning true or false.

### Example with Explanation:
```javascript
let fruits = ['apple', 'banana', 'cherry', 'date'];
console.log("Fruits:", fruits);

// Check if contains 'banana'
console.log("Contains 'banana'?", fruits.includes('banana'));  // true
console.log("Contains 'grape'?", fruits.includes('grape'));    // false

// Numbers array
let numbers = [1, 2, 3, 4, 5, 100];
console.log("Contains 100?", numbers.includes(100));           // true
console.log("Contains 50?", numbers.includes(50));             // false

// Start search from index
console.log(fruits.includes('apple', 0));     // true (search from start)
console.log(fruits.includes('apple', 1));     // false (search from index 1)

// NaN comparison (special case)
let withNaN = [1, 2, NaN, 4];
console.log("Contains NaN?", withNaN.includes(NaN));           // true (works!)
console.log("indexOf(NaN):", withNaN.indexOf(NaN));            // -1 (doesn't work)

// Validation use case
let validRoles = ['admin', 'user', 'moderator'];
let userRole = 'admin';

if (validRoles.includes(userRole)) {
    console.log("Valid role!");
} else {
    console.log("Invalid role!");
}
```

**Key Point:** Does NOT mutate original. Returns boolean. Better than indexOf for existence checks.

---

## 16. **some()** - Check if Any Match

### What it does:
Tests whether at least one element satisfies a testing function.

### Example with Explanation:
```javascript
let students = [
    { name: 'John', score: 45 },
    { name: 'Sarah', score: 92 },
    { name: 'Mike', score: 78 },
    { name: 'Lisa', score: 55 }
];

console.log("Students:", students);

// Check if any student passed (score >= 60)
let hasPassedStudents = students.some(student => student.score >= 60);
console.log("Has passed students?", hasPassedStudents);        // true

// Check if any student failed (score < 40)
let hasFailedStudents = students.some(student => student.score < 40);
console.log("Has failed students?", hasFailedStudents);        // true

// Numbers
let numbers = [2, 4, 6, 8, 10];
console.log("Has odd number?", numbers.some(num => num % 2 !== 0));  // false

let numbers2 = [2, 4, 7, 8, 10];
console.log("Has odd number?", numbers2.some(num => num % 2 !== 0)); // true

// Practical: Validate form (check if any field is empty)
let formData = [
    { field: 'name', value: 'John' },
    { field: 'email', value: '' },
    { field: 'phone', value: '123456' }
];

let hasEmptyField = formData.some(field => field.value === '');
console.log("Form has empty field?", hasEmptyField);           // true

if (hasEmptyField) {
    console.log("Please fill all fields!");
}
```

**Key Point:** Does NOT mutate original. Returns boolean. Stops early when condition is true.

---

## 17. **every()** - Check if All Match

### What it does:
Tests whether all elements satisfy a testing function.

### Example with Explanation:
```javascript
let students = [
    { name: 'John', score: 75 },
    { name: 'Sarah', score: 92 },
    { name: 'Mike', score: 88 },
    { name: 'Lisa', score: 95 }
];

console.log("Students:", students);

// Check if all students passed (score >= 60)
let allPassed = students.every(student => student.score >= 60);
console.log("All students passed?", allPassed);                // true

// Check if all students got A+ (score >= 90)
let allTopScores = students.every(student => student.score >= 90);
console.log("All got A+?", allTopScores);                      // false

// Numbers
let numbers = [2, 4, 6, 8, 10];
console.log("All even?", numbers.every(num => num % 2 === 0)); // true

let numbers2 = [2, 4, 7, 8, 10];
console.log("All even?", numbers2.every(num => num % 2 === 0)); // false

// Validation: All users logged in
let users = [
    { name: 'Alice', loggedIn: true },
    { name: 'Bob', loggedIn: true },
    { name: 'Charlie', loggedIn: true }
];

let allLoggedIn = users.every(user => user.loggedIn);
console.log("All logged in?", allLoggedIn);                    // true

if (allLoggedIn) {
    console.log("Ready to start meeting!");
}

// Age verification: All adults
let ages = [25, 32, 19, 28];
let allAdults = ages.every(age => age >= 18);
console.log("All adults?", allAdults);                         // false
```

**Key Point:** Does NOT mutate original. Returns boolean. Stops early when condition is false.

---

## Quick Comparison Table

| Function | Mutates | Returns | Best For |
|----------|---------|---------|----------|
| push/pop | ✅ Yes | Number/Element | Adding/removing from end |
| shift/unshift | ✅ Yes | Number/Element | Adding/removing from start |
| splice | ✅ Yes | Array | Adding/removing anywhere |
| slice | ❌ No | Array | Copying portions |
| concat | ❌ No | Array | Merging arrays |
| map | ❌ No | Array | Transforming elements |
| filter | ❌ No | Array | Selecting elements |
| reduce | ❌ No | Any | Aggregating values |
| find | ❌ No | Element | Finding first match |
| includes | ❌ No | Boolean | Checking existence |
| some | ❌ No | Boolean | Any element matches |
| every | ❌ No | Boolean | All elements match |
| sort | ✅ Yes | Array | Ordering elements |
| reverse | ✅ Yes | Array | Reversing order |
| join | ❌ No | String | Converting to string |

