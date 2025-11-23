//===========Datatypes==============
//--------string
/*
const myName="Joshua Jayaraj"

console.log("myname: ",myName)
console.log("string length: ",myName.length)
console.log("lowercase: ",myName.toLowerCase())
console.log("uppercase: ",myName.toUpperCase())
console.log("includes: ",myName.includes("raj"))
console.log("charAt: ",myName.charAt(0))
console.log("charAt(from last): ",myName.charAt(myName.length-2))
console.log("at",myName.at(-1))  //at and charAt are similar but only "at" can use negative indexes
console.log("string indexing: ",myName[5])
console.log("Startswith: ", myName.startsWith("Jay",7))
console.log("Endswith: ", myName.endsWith("hua",6))

myName[5] = "x"  //runs without error but doesnt change anything
console.log("cannot change letters using indexing: ",myName)

//concat
const str1 = "abc"
const str2 = "xyz"
const combined = str1.concat(" 123 ",str2)
console.log("concatenated:", combined)

//string literals
const literal = `hello
  everyone`
console.log(literal)

//literals can be used for templating
const template = `Hi my name is ${myName}`
console.log(template)
*/


//------------numbers------------
const count = 25
const price = 996.9543

console.log("isInteger: ", Number.isInteger(count))
console.log("isInteger: ", Number.isInteger(price))
console.log("round using toFixed: ", price.toFixed(2))
console.log("round using toPrecision: ", price.toPrecision(6))

const stringNumber = count.toString()
console.log("toString: ",typeof stringNumber)

//exponential forms
const positiveExp = 123e5
const negativeExp = 123e-5

console.log("positive Exponential: ",positiveExp)
console.log("negative Exponential: ",negativeExp)


//precision about 15 digits
let a = 9999999999999999
console.log("precision: ",a)


let x = "100";
let y = "10";
let z = x * y;
console.log(z)     //js will automatically convert string numbers to numbers for all mathemitcal operations except +


//number conversions with base
let myNumber = 32;
console.log("base 32:",myNumber.toString(32)) //duotrigesimal
console.log("base 16:",myNumber.toString(16)) //hexadecimal
console.log("base 12:",myNumber.toString(12)) //duodecimal
console.log("base 10:",myNumber.toString(10)) //decimal
console.log("base 8:",myNumber.toString(8)) //octal
console.log("base 2:",myNumber.toString(2)) //binary


//exponents
console.log(myNumber.toExponential(5))


//valueOf
const numObj = new Number(5)
let normalNum = numObj.valueOf()

console.log("Type: ",typeof numObj,numObj)
console.log("Type: ",typeof normalNum,normalNum)

//number class functions
console.log(Number.isFinite(123123123123123123))
console.log(Number.isNaN(123))
console.log(Number.isInteger(12.4))
console.log(Number.isSafeInteger(12422354356134))
console.log(Number.parseFloat("32.5abc"))
console.log(Number.parseInt("32.55566"))


//Number propertie
console.log(Number.EPSILON)
console.log(Number.MAX_VALUE)
console.log(Number.MIN_VALUE)
console.log(Number.MAX_SAFE_INTEGER)
console.log(Number.MIN_SAFE_INTEGER)
console.log(Number.POSITIVE_INFINITY)
console.log(Number.NEGATIVE_INFINITY)
console.log(Number.NaN)
