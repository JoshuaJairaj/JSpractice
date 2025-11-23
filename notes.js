// // var 

// var x = 10;
// var x = 20; // allowed
// console.log(x); // 20

// function testVar() {
//   if (true) {
//     var y = 5;
//   }
//   console.log(y); // 5 (y is accessible due to function scope)
// }
// testVar()


// -----------------------------------------------------------------
// let
let a = 10;
a = 15; // allowed
// let a = 20; ❌ error in same block

{
  let b = 5;
  console.log(b); // 5
}
// console.log(b); ❌// error: b is not defined

// -----------------------------------------------------------------

// const

const PI = 3.14;
// PI = 3.14159 ❌ error

const person = { name: "Vignesh" };
person.name = "Rahul"; // ✅ Allowed — only the reference is constant



//------------------------------------------------------------------------------------------------------
//Data Types 

// ===== 1. STRING =====
const name = "Vignesh";
console.log("String:", name);
console.log("Length:", name.length);
console.log("Uppercase:", name.toUpperCase());
console.log("Includes 'nesh':", name.includes("nesh"));
console.log("Char at 0:", name.charAt(0));

// ===== 2. NUMBER =====
const age = 25;
const price = 99.99;
console.log("\nNumber:", age, price);
console.log("Is Integer:", Number.isInteger(age));
console.log("To Fixed(1):", price.toFixed(1));
console.log("To String:", price.toString());

// ===== 3. BOOLEAN =====
const isActive = true;
const isAdult = age > 18;
console.log("\nBoolean:", isActive);
console.log("Is Adult:", isAdult);
console.log("Negation:", !isActive);

// ===== 4. UNDEFINED =====
let unknown;
console.log("\nUndefined variable:", unknown);

// ===== 5. NULL =====
const emptyValue = null;
console.log("Null value:", emptyValue);

// ===== 6. ARRAY =====
const fruits = ["apple", "banana", "mango"];
console.log("\nArray:", fruits);
console.log("Length:", fruits.length);
console.log("First Item:", fruits[0]);
console.log("Includes 'banana':", fruits.includes("banana"));
fruits.push("orange");
console.log("After push:", fruits);
const last = fruits.pop();
console.log("Popped item:", last);

// ===== 7. OBJECT =====
const user = {
  name: "Vignesh",
  age: 25,
  isAdmin: false
};
console.log("\nObject:", user);
console.log("Name:", user.name);
console.log("Keys:", Object.keys(user));
console.log("Values:", Object.values(user));
console.log("Has 'isAdmin':", user.hasOwnProperty("isAdmin"));



// ===== 8. FUNCTION =====
function greet(userName) {
  return "Hello, " + userName + "!";
}
console.log("\nFunction:", greet("Vignesh"));
console.log("Type of greet:", typeof greet);


// ===== 9. TYPE CHECKING =====
console.log("\n=== Type Checking ===");
console.log("String:", typeof name);
console.log("Number:", typeof age);
console.log("Boolean:", typeof isActive);
console.log("Undefined:", typeof unknown);
console.log("Null (bug):", typeof emptyValue); // 'object' (JS bug)
console.log("Array:", Array.isArray(fruits));
console.log("Object:", typeof user);
console.log("Function:", typeof greet);


//-----------------------------------------------------------------------------
//Arithmatic 


let x = 10;
let y = 5;
console.log(x + y); // 15
console.log(x - y); // 5
console.log(x * y); // 50
console.log(x / y); // 2
console.log(x % y); // 0 (modulus - remainder)



//Comparison Operators

let a = 5;
let b = "5";

console.log(a == b);  // true (loose equality, converts types)
console.log(a === b); // false (strict equality, checks type too)
console.log(a != b);  // false
console.log(a !== b); // true
console.log(a > 3);   // true
console.log(a <= 5);  // true


logical 

let age = 20;

console.log(age > 18 && age < 25); // true (AND)
console.log(age < 18 || age > 25); // false (OR)
console.log(!(age === 20));        // false (NOT)


//--------------------------------------------------


// ========== CONDITIONALS ==========

console.log("=== CONDITIONALS ===");

const score = 85;

// if-else if-else
if (score >= 90) {
  console.log("Grade: A");
} else if (score >= 75) {
  console.log("Grade: B");
} else if (score >= 60) {
  console.log("Grade: C");
} else {
  console.log("Grade: F");
}

// switch-case
const day = "Wednesday";

switch (day) {
  case "Monday":
    console.log("Start of the week!");
    break;
  case "Wednesday":
    console.log("Midweek day.");
    break;
  case "Friday":
    console.log("Almost weekend.");
    break;
  default:
    console.log("Just another day.");
    break;
}

// Ternary operator (shorthand for if-else)
const isLoggedIn = true;
const message = isLoggedIn ? "Welcome back!" : "Please log in.";
console.log("Ternary check:", message);



// ========== LOOPS ==========

console.log("\n=== LOOPS ===");

// For loop
console.log("For Loop:");
for (let i = 1; i <= 5; i++) {
  console.log(`  Count: ${i}`);
}

// While loop
console.log("\nWhile Loop:");
let count = 1;
while (count <= 3) {
  console.log(`  While Count: ${count}`);
  count++;
}

// Array forEach loop
console.log("\nforEach Loop:");
const fruits = ["apple", "banana", "mango"];
fruits.forEach((fruit, index) => {
  console.log(`  Fruit ${index + 1}: ${fruit}`);
});

// Map through array and return new array (arrow function)
console.log("\nUsing map with arrow functions:");
const numbers = [1, 2, 3, 4];
const squared = numbers.map(n => n * n);
console.log("  Squared numbers:", squared);

//till here

//------------------------------------------------


// ========== FUNCTIONS IN JAVASCRIPT ==========

// === 1. Function Declaration ===
// Can be called before it's defined due to hoisting
function greet(name) {
  return `Hello, ${name}!`;
}

console.log("Function Declaration:", greet("Vignesh")); // Hello, Vignesh!


// === 2. Function Expression ===
// Stored in a variable (not hoisted)
const sayHello = function(name) {
  return `Hi, ${name}`;
};

console.log("Function Expression:", sayHello("Rahul")); // Hi, Rahul


// === 3. Arrow Functions ===
// Shorter syntax, doesn't bind `this`
// Arrow function with block and return
const add = (a, b) => {
  return a + b;
};

console.log("Arrow Function (with return):", add(10, 5)); // 15

// Shorter one-liner arrow function (implicit return)
const multiply = (a, b) => a * b;
console.log("Arrow Function (short form):", multiply(4, 3)); // 12

// No parameters
const welcome = () => "Welcome!";
console.log("Arrow with no params:", welcome());

// One parameter
const square = n => n * n;
console.log("Arrow with one param:", square(6)); // 36


// === 4. Parameters and Return Values ===

function getFullName(firstName, lastName) {
  return `${firstName} ${lastName}`;
}

const fullName = getFullName("Vignesh", "Munikannan");
console.log("Parameters + Return:", fullName); // Vignesh Munikannan

// Default parameters
function greetUser(name = "Guest") {
  return `Hello, ${name}`;
}

console.log("Default Parameter:", greetUser()); // Hello, Guest


// === 5. Scope: Global vs Local ===

let globalVar = "I'm global";

function scopeExample() {
  let localVar = "I'm local";
  console.log(globalVar); // Can access global
  console.log(localVar);  // Local to this function
}

scopeExample();
// console.log(localVar); // ❌ Error: localVar is not defined


// === 6. Closures (Basic Understanding) ===

// A closure is when a function "remembers" the variables from its outer scope

function outerFunction(outerVar) {
  return function innerFunction(innerVar) {
    console.log("Outer Variable:", outerVar);
    console.log("Inner Variable:", innerVar);
  };
}

const myClosure = outerFunction("outside");
myClosure("inside");
// Output:
// Outer Variable: outside
// Inner Variable: inside

// Another closure example: counter

function createCounter() {
  let count = 0;
  return function () {
    count++;
    console.log("Current Count:", count);
  };
}

const counter = createCounter();
counter(); // 1
counter(); // 2
counter(); // 3


// === 7. Summary Check ===

console.log("\n=== SUMMARY ===");
console.log("- Function Declaration is hoisted.");
console.log("- Function Expression is not hoisted.");
console.log("- Arrow Functions are concise and do not have their own 'this'.");
console.log("- Parameters can be defaulted. Functions return values using return.");
console.log("- Local variables exist inside functions only.");
console.log("- Closures remember variables even after outer function finishes.");


//-------------------------------------------------------------------------------------------

// ========== OBJECTS ==========

// 1. Creating an object
const person = {
  name: "Vignesh",
  age: 25,
  isAdmin: true,
  hobbies: ["reading", "coding"]
};

// 2. Accessing properties
console.log("Name:", person.name);       // Dot notation
console.log("Age:", person["age"]);      // Bracket notation
console.log("Is Admin:", person.isAdmin);
console.log("First Hobby:", person.hobbies[0]);

// 3. Modifying properties
person.age = 26;
person.country = "India"; // Adding new property
delete person.isAdmin;    // Deleting a property

console.log("\nModified Person Object:", person);

// 4. Looping over object properties
console.log("\nObject Keys:");
for (let key in person) {
  console.log(`${key}: ${person[key]}`);
}


// ========== ARRAYS ==========

// 1. Creating an array
const numbers = [1, 2, 3, 4, 5];
const mixed = [1, "apple", true, null, { key: "value" }];

console.log("\nNumbers Array:", numbers);
console.log("Mixed Array:", mixed);

// 2. Accessing and modifying array items
console.log("First number:", numbers[0]);
numbers[2] = 99; // Modify value at index 2
numbers.push(6); // Add at end
numbers.unshift(0); // Add at beginning
const removed = numbers.pop(); // Remove from end

console.log("Modified Numbers Array:", numbers);
console.log("Removed Number:", removed);


// ========== ARRAY METHODS ==========

console.log("\n=== Array Methods ===");

// map: transform each item
const squares = numbers.map(n => n * n);
console.log("Squares:", squares);

// filter: return items that meet condition
const evenNumbers = numbers.filter(n => n % 2 === 0);
console.log("Even Numbers:", evenNumbers);

// reduce: accumulate values into one (e.g., sum)
const total = numbers.reduce((sum, curr) => sum + curr, 0);
console.log("Sum of Numbers:", total);


// More useful array methods:
console.log("\nOther Array Methods:");
console.log("Includes 4:", numbers.includes(4));
console.log("Index of 99:", numbers.indexOf(99));
console.log("Sorted Numbers:", [...numbers].sort((a, b) => a - b)); // non-destructive sort


// ========== Summary ==========

console.log("\n=== SUMMARY ===");
console.log("- Objects use key-value pairs.");
console.log("- Arrays are ordered lists (indexed).");
console.log("- Use map/filter/reduce for transforming and processing arrays.");
console.log("- Use dot or bracket notation for accessing object properties.");



//-----------------------------------------------------------------

// ========== 1. DESTRUCTURING ==========

// --- Object Destructuring ---
const user = {
  name: "Vignesh",
  age: 25,
  location: "Tamil Nadu"
};

const { name, age, location } = user;
console.log("Object Destructuring:");
console.log("Name:", name);       // Vignesh
console.log("Age:", age);         // 25
console.log("Location:", location); // Tamil Nadu

// --- Array Destructuring ---
const fruits = ["apple", "banana", "mango"];
const [first, second, third] = fruits;
console.log("\nArray Destructuring:");
console.log("First:", first);   // apple
console.log("Second:", second); // banana


// ========== 2. SPREAD OPERATOR (...) ==========

// --- Array Spread ---
const moreFruits = ["orange", ...fruits, "grapes"];
console.log("\nSpread with Arrays:");
console.log("All Fruits:", moreFruits);

// --- Object Spread ---
const updatedUser = { ...user, age: 26, country: "India" };
console.log("\nSpread with Objects:");
console.log("Updated User:", updatedUser);


// ========== 3. REST OPERATOR (...) ==========

// --- Function with Rest Parameters ---
function sum(...numbers) {
  return numbers.reduce((total, num) => total + num, 0);
}

console.log("\nRest Operator in Functions:");
console.log("Sum of 1,2,3,4:", sum(1, 2, 3, 4)); // 10

// --- Array Destructuring with Rest ---
const [mainFruit, ...otherFruits] = fruits;
console.log("Main Fruit:", mainFruit);
console.log("Other Fruits:", otherFruits);


// ========== 4. TEMPLATE LITERALS ==========

const product = "Phone";
const price = 999.99;
const message = `The ${product} costs ₹${price} and is available now!`;

console.log("\nTemplate Literals:");
console.log(message); // The Phone costs ₹999.99 and is available now!


// ========== 5. MODULES (IMPORT / EXPORT) ==========

// ⚠️ Note: The following code won't run in Node.js without being in separate files.
// For demo, just read and understand. You'd need to use ES modules (`.mjs`) or a bundler (like Webpack) or browser support for full use.

//
// 👉 export from a file (mathUtils.js)
//
// export const add = (a, b) => a + b;
// export const subtract = (a, b) => a - b;
//
// or
// export default function multiply(a, b) {
//   return a * b;
// }

//
// 👉 import in another file
//
// import { add, subtract } from './mathUtils.js';
// import multiply from './mathUtils.js';
//
// console.log(add(2, 3));       // 5
// console.log(multiply(2, 3));  // 6

console.log("\nImport/Export: Check comments for usage in modules.");


// ========== SUMMARY ==========

console.log("\n=== SUMMARY ===");
console.log("- Destructuring simplifies object/array unpacking.");
console.log("- Spread `...` copies/merges arrays or objects.");
console.log("- Rest `...` collects multiple values into one.");
console.log("- Template literals allow variables inside strings using backticks.");
console.log("- Modules help split code across files using `import` / `export`.");



//---------------------------------------------------------

/*DOM Manipulation (optional for context)

Basic DOM selectors



Event listeners 

-------------------------------------------------------------

2. Fundamental Programming Concepts
Debugging & Console Usage

Understanding errors and stack traces

How the browser runs JavaScript (runtime basics)


------------------------------------------------------------------------------------------

execution


console.log("1: Start");

// Macrotask scheduled
setTimeout(() => {
  console.log("5: setTimeout callback (macrotask)");
}, 0);

// Microtask scheduled
Promise.resolve().then(() => {
  console.log("4: Promise callback (microtask)");
});

// Async function
async function asyncFn() {
  console.log("2: asyncFn start");
  await Promise.resolve();     // yields back to runtime, schedules continuation as microtask
  console.log("6: asyncFn after await (microtask)");
}
asyncFn();

console.log("3: End of main script");


------------

with and without await


async function noAwait() {
  console.log("A: start");
  Promise.resolve().then(() => console.log("C: then‑callback"));
  console.log("B: end");
}

async function withAwait() {
  console.log("1: start");
  await Promise.resolve(); 
  console.log("3: after await");
}

console.log("0: before noAwait");
noAwait();
console.log("0.5: between calls");
withAwait();
console.log("1.5: after withAwait");

// Possible output:
//
// 0: before noAwait
// A: start
// B: end
// 0.5: between calls
// 1: start
// 1.5: after withAwait
// C: then‑callback      ← microtask from noAwait’s Promise.then
// 3: after await        ← microtask from withAwait

 */