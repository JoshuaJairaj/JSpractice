const person = {
    firstname:"Joshua",
    lastname:"Jayaraj J",
    age:20,
    gender:"male",
    native:"erode",
    fullname : function(){
        return this.firstname+" "+this.lastname
    },
    fullnameArrow : (p) => p.firstname+" "+p.lastname
}

console.log(person)
//accessing object properties
console.log(person.firstname)
console.log(person["lastname"])
console.log(person.age)
console.log(person.fullname())
console.log(person.fullnameArrow(person))

//delete an object property
delete person.native
console.log("native",person.native)

//difference between freeze and seal
// Object.freeze(person)      //after freezing cant add, delete or modify the properties of an object
// Object.seal(person)        //after seal u can modify the existing properties but cant add, delete properties

//objects can also be created as empty objects and properties can be defined later
const Student = {}
Student.name="Joshua"
Student.age=15
Student.class=10

console.log("Student")
console.log(Student.name)
console.log(Student.age)
console.log(Student.class)

//constructors for objects
function Product(name, price, company ="Apple"){ //company has a default value so it will be used if no val is passed for company property.
    this.productName = name,
    this.price = price,
    this.offer = "Diwali offer"  //fixed value properties
    this.company = company
}

const firstProduct = new Product("Iphone",150000,"Samsung")
console.log(firstProduct.productName, firstProduct.price, firstProduct.offer,firstProduct.company)


//nested objects
const mydetails = {
    name:"Joshua",
    age:20,
    cars:{
        car1: "BMW",
        car2: "Bentley",
        car3: "Mercedes"
    }
}

console.log(mydetails.cars)
console.log(mydetails.cars.car2)
console.log(mydetails.cars["car3"])



//---------displaying object properties
//1.  displaying obj properties by accessing them manually
console.log("Accessing properties manually")
console.log(Student.name)
console.log(Student.age)
console.log(Student.class)


//2. iterating through properties using for loop (will get keys and we will access props manually)
console.log("Iterating through properties using for loop")
for(let i in Student){
    console.log(i,":",Student[i])
}

//3. Object.values() function (will get only values directly)
console.log("Getting property values using Object.values()")
const propArray = Object.values(Student)
console.log(propArray)
const propString  = propArray.toString()
console.log(propString)

//4.Object.entries() function (will get key, value pairs)
console.log("Getting property values using Object.entries()")
for( let [prop,value] of Object.entries(Student)){
    console.log(prop,":",value)
}

//5. using JSON.stringify()
const stringProp = JSON.stringify(Student)
console.log("Stringified Object:",stringProp)


//property shorthand
let myName = "Joshua"
let age = 20

const MyObj = {myName,age}
console.log(MyObj.myName)
console.log(MyObj.age)


//optional chaining
const personA = {
  name: "Joshua",
  address: {
    city: "Chennai",
  }
};

console.log("city:",personA.address?.city);   // Chennai
console.log("company:",personA.work?.company);   // undefined (no error)

//nullish coalescing
console.log(personA.country ?? "India")


//object destructuring
let myDetails = {
    Name: "Joshua",
    Age:20,
    country: "India"
}

console.log("---Destructuring---")
let {Name,Age,country} = myDetails
console.log(Name)
console.log(Age)
console.log(country)