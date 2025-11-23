function deepClone(obj) {
  if (obj === null || typeof obj !== "object") return obj;
  const clone = Array.isArray(obj) ? [] : {};
  for (let key in obj) {
    clone[key] = deepClone(obj[key]);
  }
  return clone;
}

const obj = {name:"Joshua",age:20,address:{city:"Erode",country:"India"}}
const arr = [[1,3,5,7],[2,4]]

const deep1 = structuredClone(obj);
const deep2 = JSON.parse(JSON.stringify(deep1))
const deep3 = deepClone(obj)
const deep4 = structuredClone(arr)
const deep5 = deepClone(arr)

console.log("Before changes.....")
console.log("deep1:",deep1)
console.log("deep2:",deep2)
console.log("deep3:",deep3)
console.log("deep4:",deep4)
console.log("deep5:",deep5)


obj.address.city = "Coimbatore"
arr[1].push(6)

console.log("After changes.....")
console.log("deep1:",deep1)
console.log("deep2:",deep2)
console.log("deep3:",deep3)
console.log("deep4:",deep4)
console.log("deep5:",deep5)

