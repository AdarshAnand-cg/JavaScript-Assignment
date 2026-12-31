// Spread operator
// Copy an array
let a = [1, 2, 3];
let b = [...a];          // new independent copy

// Merge arrays
let Students1 = ["Prakash", "Vinod"];
let Students2 = ["Mayank", "Ohm"];
let topics = [...Students1, ...Students2];  // ["HTML", "Tags", "CSS", "Selectors"]
console.log(topics)

let arr = [1, 2, 3];
let result = [0, ...arr, 4];     // [0, 1, 2, 3, 4]

let users = {
    name :"Santosh",
    class :"12th",
}
userInfo = {...users}
console.log(userInfo)

let student = { name: "Jenil", age: 19 };
let updated = { ...student, age: 20, branch: "CSE" };
console.log(updated)

// Add or overwrite Property
sum = (a, b, c) => {
  return a + b + c;
}

let nums = [10, 20, 30];
console.log(sum(...nums));   //It unpack the nums array and perform the function activity

console.log(Math.max(...[85, 92, 78]));  //using ... let choose each element of the array for maximum value
console.log(Math.min(...[12,34,23,23,45,89]))

// let employee = {
//     company : "Arvon Pvt. Ltd",
//     info : [
//         {name : "Ayush", salary : 56000},
//         {name : "Aman", salary : 54500},
//         {name : "Aakash", salary : 49000},
//         {name : "Arnav", salary : 60000},
//         {name : "Aakrish", salary : 54500},
//         {name : "Abhay", salary : 80000},
//         {name : "Amit", salary : 45600},
//         {name : "Abhishek",salary : 105000}
//     ]
// }
// let salaries = []
// for(i in employee.info){salaries.push(employee.info[i].salary)
//     a = Math.max(...salaries)
//     employee.info[i].salary == a ? b = employee.info[i].name : null}
// total = salaries.reduce((acc,c) => acc += c)
// console.log(`Total Salary : ₹${total}\nAverage Salary : ₹${(total/Number(i)+1).toFixed(2)}\nHighest One : ${b} => ₹${a}`)

