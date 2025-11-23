//====================Variables======================
/* //-------Var----------
a=10;
var a;
console.log(a) //10

var x = 5
var y = 6
var total = x+y
console.log("total: ",total)
total = 20
console.log("total: ",total)  //var can be reassigned
var total = "total amount"
console.log("total: ", total) //var can be redeclared


//multiple variables in single statement (can also span in multiple lines)
var myName="Joshua", age=20
console.log("name:",myName)
console.log("Age:",age)

//can use arithmetic operators when defining a variable
var m = 2+3;
var sample = "Hello "+"World!"
console.log("m: ",m)
console.log("Sample: ",sample)

//adding strings and numbers
var s1 = 5+2+"3"
console.log("S1:",s1)

var s2 = "5"+2+3
console.log("S2: ",s2)
*/


//---------let-----------
let a = 10
console.log("a: ",a)


a=20
console.log("a: ",a)  //let can be reassigned

// let a=20;
// console.log("a: ",a)    let cannot be redeclared!


/*b=20
let b;
console.log(b) */    //let cannot be hoisted


//--------const---------
const pi=3.14;
console.log("PI:",pi)  //const is function scope, cannot be reassigned, cannot be redeclared.

const person = {name:"Joshua", age:20}
person.name="George"
console.log("person: ",person)  //attribute values of const can be changed because in const only the refernce is constant.

