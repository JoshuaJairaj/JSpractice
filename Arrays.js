const fruits = ["Apple", "Mango", "Blueberry", "pineapple", "kiwi", "peach", "watermelon"]
const fruits2 = ["Apple", "Mango", "Blueberry", "pineapple", "kiwi", "peach", "watermelon"]


console.log(fruits.slice(1,4))
console.log(fruits)

fruits.splice(1,3)
console.log(fruits)

// //accessing individual array element
// console.log(fruits[0])

// //modifying array elements
// fruits[1] = "Orange"
// console.log(fruits)

// //iterating through array elements
// console.log("iterating with for loop")
// for(let i of fruits){
//     console.log(i)

// }

// for (let i in fruits){
//     console.log(fruits[i])
// }

//iterating with forEach loop
// console.log("iterating with forEach loop")
// fruits.forEach((item)=> console.log(item.toUpperCase()))

// //how to identify an array?
// console.log(typeof fruits)
// console.log(Array.isArray(fruits))
// console.log(fruits instanceof Array)

// //length
// console.log("Length:",fruits.length)
// console.log("toString:",fruits.toString())
// console.log("At:",fruits.at(2))
// console.log("Join:",fruits.join(" + "))
// fruits.push("Strawberry")
// console.log("Push:",fruits)

// fruits.pop()
// console.log("Pop:",fruits)

// fruits.shift()
// console.log(fruits) 

// fruits.unshift("Melon")
// console.log(fruits)

// delete fruits[1]
// console.log(fruits)  //less used because it replaces the removed values as undefined

// const fruits2 = ["guava","muskmelon","custard apple"]

// const totalFruits = fruits.concat(fruits2)
// console.log(totalFruits)

// //flatmap
// const arr = [1, 2, 3];
// const flatmap1 = arr.flatMap(x => [x, x * 2]);
// console.log(flatmap1); // [1, 2, 2, 4, 3, 6]


// const words = ["hello world", "food drinks"];
// const flatmap2 = words.flatMap(sentence => sentence.split(" "));
// console.log(flatmap2); // ["hello", "world", "foo", "drinks"]


// //splicing (start,deletecount,item1,item2,...)
// //delete 
// const splice1 = fruits.splice(1,2)
// console.log(splice1)
// console.log(fruits)

// //adding new elements at desired index
// const splice2 = fruits.splice(3,0,"Pear")
// console.log(splice2)
// console.log(fruits)

// //replacing elements
// fruits.splice(3,2,"apple","mosambi","guava")
// console.log(fruits)


// //toSpliced will create a copy while splice will alter the original array
const tospliced = fruits.toSpliced(3,2)
console.log(tospliced)

// //slicing
// const slice1 = fruits.slice(1,4)
// console.log(slice1)

// console.log("Before splice:",fruits)
// console.log("Splice returns:",fruits.splice(6,3))
// console.log("After splice:",fruits)



// const nums = [15,20,31,40,55,25]
// console.log(nums.find(num => num%2===0))
// console.log(nums.findIndex(num => num>30))
// console.log(nums.findLast(num=> num>30))

// //sorting arrays
// const sortedArr = nums.toSorted() //sort will sort the original array, toSorted will create a sorted copy of the original array
// console.log(sortedArr) 
// const reversedArr = nums.toReversed()
// console.log(reversedArr)
// console.log(nums.reverse())
// console.log(nums.sort())
// console.log(nums.sort().reverse())

const nums = [1,2,3,4,5,6,7,8,9,10]
console.log(nums.sort())
console.log(nums.sort((a,b)=>b-a).reverse());


// //sort will sort the array in lexicographical order, but below sort methods will compare the values and sort them
// console.log(nums.sort((a,b)=>a-b))   //ascending
// console.log(nums.sort((a,b)=>b-a))   //descending

// const randomNums = nums.sort(()=>0.3-Math.random())
// console.log("Random:",randomNums)


// //finding min,max in an array
// console.log(Math.min.apply(null,nums))
// console.log(Math.max.apply(null,nums))


// fruits.forEach((item,index)=> console.log(fruits[index]))
