function toCelsius(fahrenheit) {
  return (5/9) * (fahrenheit-32);
}

//function invocation
let value = toCelsius(50);
console.log("Traditional function:",value)

//reference to the function
let func = toCelsius;
console.log("Reference to function:",func)

//arrow functions
let myFunction = (a, b) => a * b;
console.log("Arrow function:",myFunction(3,5))

//default parameters
function defaultParams(x, y = 10) {
  return x + y;
}
let result = defaultParams(5);
console.log("default params: ",result)
result = defaultParams(5,5)
console.log("default params: ",result)


//spreading args
function sum(...args){
    let total= 0
    for (let i of args) total+=i
    return total
}

const sums = sum(1,2,3,4,5,6)
console.log("Sum using spread:",sums)

//callback functions
function greet1(name, callback) {
  console.log("Hello, " + name + "!");
  callback();
}

function sayGoodbye() {
  console.log("Goodbye!");
}
greet1("Anna", sayGoodbye);



//IIFE (Immediately Invoked Function Expression)
const IIFE = (function(a,b){
  return a+b
})(10,25)

console.log("IIFE:",IIFE)

const IIFEArrow = (() => {
    return "Arrow IIFE executed!"
})();
console.log(IIFEArrow)


//first class functions (functions are treated as values in js)
//1. Assigning a Function to a Variable
const greet = function() {
    console.log("Hello!");
};
greet();


//2. Passing a Function as an Argument
function sayHello() {
    console.log("Hello!");
}

function process(fn) {
    fn();  
}

process(sayHello);


//3: Returning a Function from Another Function
function outer() {
    return function() {
        console.log("Inner function executed!");
    };
}

const innerFn = outer();
innerFn();


//4. Storing Functions in an Array
const arr = [
    () => console.log("One"),
    () => console.log("Two")
];

arr[0]();
arr[1]();

//higher order function takes in another function as argument or returns another function
//1. HOF that takes a function as argument
function greet1() {
    console.log("Hello!");
}
function callFunction(fn) {   
    fn();                     
}

callFunction(greet1);


//2. HOF that returns another function
function multiply(num) {
    return function(x) {
        return num * x;
    };
}
const double = multiply(2);
console.log(double(5));   // 10
// console.log("HOF 2nd type:",multiply(5)(2))


//3. HOF Example — setTimeout (Realtime example)
setTimeout(function() {
    console.log("Executed after 5 seconds");
}, 5000);

//Array Methods (map, filter, reduce) — All Are HOFs
//map()
let nums2 = [1, 2, 3];
const doubled = nums2.map(n => n * 2);
console.log(doubled); 

//filter()
nums2 = [1, 2, 3, 4];
const even = nums2.filter(n => n % 2 === 0);
console.log(even); 

//reduce()
nums2 = [1, 2, 3];
const sum2 = nums2.reduce((total, n) => total + n, 0);
console.log(sum2); 