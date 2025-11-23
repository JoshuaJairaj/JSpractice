// Create a Map
const fruits = new Map([
  ["apples", 500],
  ["bananas", 300],
  ["oranges", 200]
]);
console.log(fruits)

// Create a Map
const fruits2 = new Map();

// Set Map Values
fruits2.set("apples", 500);
fruits2.set("bananas", 300);
fruits2.set("oranges", 200);
console.log(fruits2)

//set,get
fruits.set('oranges',800)
console.log(fruits)
console.log(fruits.get('oranges'))
console.log(fruits.size)
// fruits.delete("bananas")
console.log(fruits.has("bananas"))
console.log(fruits)
// fruits.clear()
// console.log(fruits)

//maps are also objects but how to check whthee it is map
console.log(typeof fruits)
console.log(fruits instanceof Map)

//accessing keys, values or key-value pairs
let text = "";
for (const x of fruits.entries()) {
    text += `[${x}], `;
}
console.log(text)

text = "";
for (const x of fruits.values()) {text += `${x}, `;}
console.log(text)

text = "";
for (const x of fruits.keys()) {text += `${x}, `;}
console.log(text)

//----------Groupby function in sets
// Create an Array
const fruits3 = [
  {name:"apples", quantity:300},
  {name:"bananas", quantity:500},
  {name:"oranges", quantity:200},
  {name:"kiwi", quantity:150}
];

function myCallback({ quantity }) {
  return quantity > 200 ? "ok" : "low";
}

// Group by Quantity
result = Map.groupBy(fruits3, myCallback);
console.log(result)
