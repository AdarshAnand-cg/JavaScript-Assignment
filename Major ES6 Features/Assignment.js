// =================================================================================================================================
// 1. Insert Variables (Interpolation)
// =================================================================================================================================

//----------------------------Question => 1.1----------------------------
// Ans:- The Purpose of ${} in template literals is to make differentite between ordinary text andvariables and their Expression.Means,inside the ${} variable is stored for their representation and even operations.

//----------------------------Question => 1.2----------------------------
let firstName = "Rahul";
let city = "Ahmedabad";

console.log(`My name is ${firstName} and I live in ${city}.`);

// Output
// My name is Rahul and I live in Ahmedabad

//----------------------------Question => 1.3----------------------------
// let product = "Laptop";
// let price = 45000;

// let message = "The ${product} costs Rs. ${price}";
// console.log(message);

let product = "Laptop";
let price = 45000;

let message = `The ${product} costs Rs. ${price}`;
console.log(message);

// Ans:- Without backtics , the ${} treated as ${} . The message is written as The ${product} costs Rs. ${price} because backtics makes this thing useful.

//----------------------------Question => 1.4----------------------------
let studentName = "Adarsh Anand";
let collegeName = "Coding Gita";
let semester = "1st Semester"

console.log(`My Name is ${studentName}. I am from ${collegeName} in ${semester}`)

//----------------------------Question => 1.5----------------------------
let movieName = "Iron Man";
let actor = "Robert Doweny Jr.";
let releaseYear = 2008

console.log(`The Movie name is ${movieName} starring with ${actor} as an main actor and it is released in ${releaseYear}`)

// =================================================================================================================================
// 2. Insert Expressions
// =================================================================================================================================

//----------------------------Question => 2.1----------------------------
// An Expression means any operation on any variable.

//----------------------------Question => 2.2----------------------------
let x = 15;
let y = 5;

console.log(`Addition: ${x + y}`);
console.log(`Division: ${x / y}`);
console.log(`Remainder: ${x % y}`);
// 20
// 3
// 0

//----------------------------Question => 2.3----------------------------
let a = 12;
let b = 8;

console.log(`Result: ${a + b * 2}`);
console.log(`Result: ${(a + b) * 2}`);
// Result: 28
// 40

//----------------------------Question => 2.4----------------------------

let length = 25;
let width = 10;

console.log(`The Perimeter of This Rectangle is ${2(length + width)} and its Area is ${length * breadth}`)

//----------------------------Question => 2.5----------------------------
let principal = 10000;
let rate = 8
timeInYears = 5

console.log(``)



