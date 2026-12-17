// =================================================================================================================================
// 1. Array Destructuring
// =================================================================================================================================

//----------------------------Question => 1.1----------------------------
// Array Destructuring is a method in javascript to get access of element of Array,object or function in easy way and it takes less time to run the code than transerversing.

//----------------------------Question => 1.2----------------------------
let employee = ["Riya", 25, "Developer"];

let [name, age, role] = employee;

console.log(name);
console.log(age);
console.log(role);
// Output
`Riya
 25
 Developer
`
//----------------------------Question => 1.3----------------------------
let colors = ["Red", "Green", "Blue"];

let [first, second, third] = colors;  //Changing {} to [].Because it is the right syntax for destructuring the array

console.log(first, second, third);

//----------------------------Question => 1.4----------------------------
let product1_4 = {
    name1_4 : "Laptop",
    price1_4 : 60000,
    quantity1_4 : 8
}

let {name1_4 ,price1_4, quantity1_4} = product1_4
console.log(name1_4,price1_4,quantity1_4)

//----------------------------Question => 1.5----------------------------
let language1_5 = ["Python", "Javascript", "C++", "Java", "Rust"]
let [a1_5,b1_5,c1_5] = language1_5
console.log(a1_5,b1_5,c1_5)

//----------------------------Question => 1.6----------------------------
let employee1_6 = ["Karan", "IT", 25000, "Ahmedabad"];
let [ name1_6,sector1_6,price1_6,place1_6 ] = employee1_6;
console.log(name1_6,sector1_6,price1_6)

//----------------------------Question => 1.7----------------------------
let 
