// // Create a Set
// const letters = new Set();

// // Add,delete Variables to the Set
// letters.add("a");
// letters.add("b");
// letters.add("c");
// letters.add("d")
// console.log("before duplicate:",letters)
// letters.add("d")
// console.log("After duplicate:",letters)   //return same result because set does not allow duplicate values
// letters.delete("d")

// // List all Elements
// for (const x of letters) {
//   console.log(x)
// }

// //sets are objects
// console.log(typeof letters)
// //how to find whether it is a set
// console.log(letters instanceof Set)

// //set methods
// console.log(letters.size)
// console.log(letters.has("c"))
// console.log("values:",letters.values())
// console.log("keys:",letters.keys())

// //difference between values and entries
// for (let value of letters.values()) {
//   console.log(value); 
// }
// // Using entries()
// for (let entry of letters.entries()) {
//   console.log(entry);
// }

// //set logics
// const A = new Set(['a','b','c']);
// const B = new Set(['b','c','d']);

// let C = A.union(B);
// console.log("union:",C)

// C = A.difference(B)
// console.log("difference:",C)

// C = A.intersection(B)
// console.log("intersection:",C)

// C = A.symmetricDifference(B)
// console.log("symmetric diff:",C)

// C = A.isSubsetOf(B) //true if A = [a,b], B= [a,b,c,d]
// console.log(C)

// C = A.isSupersetOf(B)  //true if B = [a,b,c,d], B = [b,c]
// console.log(C)



const myObj = '{"name": "Joshua","age": 20}'

console.log("Keys:",Object.keys(myObj))
console.log("Vals:",Object.values(myObj))
console.log("Entries:",Object.entries(myObj))

const myObj2 = JSON.parse(myObj)

console.log("Keys:",Object.keys(myObj2))
console.log("Vals:",Object.values(myObj2))
console.log("Entries:",Object.entries(myObj2))

