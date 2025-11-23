const obj = {name:"Joshua",age:20,address:{city:"Erode",country:"India"}}
const arr = [[1,3,5,7],[2,4]]

const shallow1 = {...obj}
const shallow2 = Object.assign({},obj)
const shallow3 = arr.slice()
const shallow4 = Array.from(arr)


console.log("Before changing.....")
console.log("shallow1:",shallow1)
console.log("shallow2:",shallow2)
console.log("shallow3:",shallow3)
console.log("shallow4:",shallow4)

obj.address.city = "Coimbatore"
arr[1].push(6)

console.log("After changes.....")
console.log("shallow1:",shallow1)
console.log("shallow2:",shallow2)
console.log("shallow3:",shallow3)
console.log("shallow4:",shallow4)
