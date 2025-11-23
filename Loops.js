//for loop
console.log("for loop")
for (let i=0;i<5;i++){
    console.log(i)
}


//while loop
console.log("while loop")
let i=0
while(i<5){
    console.log(i)
    i++;
}


//do while loop
let a=0
console.log('Do while')
do{
    console.log(a)
    a++
}while(a<5)


//map 
const numbers = [1,2,3,4,5]
let result = numbers.map((i)=> i*10)
console.log("map function: ",result)



//forEach loop
const numberlist = [65, 44, 12, 4];
numberlist.forEach(myFunction)
function myFunction(item, index, arr) {
  arr[index] = item * 10;
}
console.log("numberList(for each loop): ",numberlist)

//flattening arrays
const nested = [1,2,[3,4,[5,6,[7]]]]
let flattened = nested.flat(2)
let fullFlat = nested.flat()

console.log("Partially flattened: ",flattened)
console.log("Fully flattened: ",fullFlat)


//filter
const even_nums = numbers.filter((i)=> i%2==0)
console.log("Even: (filter)",even_nums)


//reduce
let mytotal = numbers.reduce((total,i) => total+i)
console.log("Total: (reduce)",mytotal)


//some
const hasSomeEven = numbers.some((element) => element % 2 === 0);
console.log("Some :",hasSomeEven); 

//every
const hasEveryEven = numbers.every((element) => element % 2 === 0);
console.log("Every :",hasEveryEven); 


const fruits = ["jackfruit","apple","banana","grapes","orange"]

//find
const findInALoop = fruits.find((element) => element.length===5);
console.log("Find :",findInALoop); 

//find Index
const findIndexInALoop = fruits.findIndex((element) => element.length===6);
console.log("Find Index :",findIndexInALoop); 

//toSorted
const sortedFruits = fruits.toSorted()
console.log("sorted:",sortedFruits)

//sorting lengthwise using toSorted
const LengthSortedFruits = fruits.toSorted((a,b) => a.length-b.length)
console.log("sorted:",LengthSortedFruits)

//sorting lengthwise descending using toSorted
const LengthSortedFruitsReverse = fruits.toSorted((a,b) => b.length-a.length)
console.log("sorted:",LengthSortedFruitsReverse)