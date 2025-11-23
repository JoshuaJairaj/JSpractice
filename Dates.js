//==========Dates
//todays date
let d = new Date()
console.log(d)
//custom date
const myDate = new Date("2022-11-23")
console.log(myDate)


//different ways of creating dates
d = new Date("October 13, 2014 11:13:00");
console.log(d)
d = new Date("2022-03-25");
console.log(d)

//JS always stores dates as number of milliseconds from "jan 01 1970"
//excess days will be added to next month
//6 numbers specify year, month, day, hour, minute, second:
d = new Date(2018, 11, 24, 10, 33, 30);
console.log(d)

//5 numbers specify year, month, day, hour, and minute:
d = new Date(2018, 11, 24, 10, 33);
console.log(d)

//4 numbers specify year, month, day, and hour:
d = new Date(2018, 11, 24, 10);
console.log(d)

//3 numbers specify year, month, and day:
d = new Date(2018, 11, 24);
console.log(d)

//2 numbers specify year and month:
d = new Date(2018, 11);
console.log(d)

//1 number will be considered as milliseconds
d = new Date(2018)
console.log(d)

//displaying dates (when displaying dates in HTML it will be automatically converted to string using toString function)
console.log("toString: ",d.toString())
//toDateString makes it more readable
console.log("toDateString: ",d.toDateString())
//convert to utc timing
console.log("toUTCString: ",d.toUTCString())
//convert to iso timing
console.log("toISOString: ",d.toISOString())