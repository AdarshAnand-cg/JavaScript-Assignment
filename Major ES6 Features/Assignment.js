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

// =================================================================================================================================
// 2. Insert Expressions
// =================================================================================================================================

//----------------------------Question => 2.5----------------------------

let principal = 10000;
let rate = 8;
let timeInYears = 5;

let simpleInterest = (principal * rate * timeInYears) / 100;

console.log(`Simple Interest: Rs. ${simpleInterest}`);

// Output
// Simple Interest: Rs. 4000


// =================================================================================================================================
// 3. Multiline Strings
// =================================================================================================================================

//----------------------------Question => 3.1----------------------------
// Ans:- A multiline string is a string that contains text in multiple lines.
// Template literals make it easier to create multiline strings because we can
// directly write text on separate lines using backticks (`) without using \n.

//----------------------------Question => 3.2----------------------------

let message3_2 = `
JavaScript
Python
Java
`;

console.log(message3_2);

// Output
//
// JavaScript
// Python
// Java


//----------------------------Question => 3.3----------------------------

// let details = "Name: Riya
// Age: 20
// Course: B.Tech";

// console.log(details);

let details3_3 = `Name: Riya
Age: 20
Course: B.Tech`;

console.log(details3_3);

// Ans:- The mistake was using double quotes instead of backticks.
// Double quotes do not support multiline strings directly.
// We should use backticks to write strings in multiple lines.


//----------------------------Question => 3.4----------------------------

let employeeName3_4 = "Karan";
let department3_4 = "Development";
let salary3_4 = 30000;

let employeeDetails3_4 = `Employee Details
Name: ${employeeName3_4}
Department: ${department3_4}
Salary: ${salary3_4}`;

console.log(employeeDetails3_4);


//----------------------------Question => 3.5----------------------------

let restaurantMenu3_5 = `Restaurant Menu
-----------------------
Pizza: Rs. 250
Burger: Rs. 120
Pasta: Rs. 180
Sandwich: Rs. 100`;

console.log(restaurantMenu3_5);


//----------------------------Question => 3.6----------------------------

let universityNotice3_6 = `IMPORTANT NOTICE
----------------
Examination starts from 15 January.
Students must carry their ID cards.
Report 30 minutes before the exam.`;

console.log(universityNotice3_6);


//----------------------------Question => 3.7----------------------------

let customerName3_7 = "Adarsh Anand";
let productName3_7 = "Laptop";
let quantity3_7 = 2;
let price3_7 = 45000;
let totalAmount3_7 = quantity3_7 * price3_7;

let invoice3_7 = `INVOICE
-----------------------
Customer Name: ${customerName3_7}
Product: ${productName3_7}
Quantity: ${quantity3_7}
Price per Item: Rs. ${price3_7}
Total Amount: Rs. ${totalAmount3_7}`;

console.log(invoice3_7);


// =================================================================================================================================
// 4. HTML Templates
// =================================================================================================================================

//----------------------------Question => 4.1----------------------------
// Ans:- HTML templates in JavaScript are used to create HTML content dynamically.
// Template literals are useful because they allow us to insert variables and
// expressions directly inside HTML using ${}.
// They also support multiline strings, which makes HTML code easier to write.

//----------------------------Question => 4.2----------------------------

let product4_2 = "Smartphone";
let price4_2 = 25000;

let html4_2 = `
<div>
    <h2>${product4_2}</h2>
    <p>Price: Rs. ${price4_2}</p>
</div>
`;

console.log(html4_2);

// Output
// <div>
//     <h2>Smartphone</h2>
//     <p>Price: Rs. 25000</p>
// </div>


//----------------------------Question => 4.3----------------------------

// let course = "Full Stack Development";
// let duration = "6 Months";

// let card = "
// <div>
//     <h2>${course}</h2>
//     <p>${duration}</p>
// </div>
// ";

// console.log(card);

let course4_3 = "Full Stack Development";
let duration4_3 = "6 Months";

let card4_3 = `
<div>
    <h2>${course4_3}</h2>
    <p>${duration4_3}</p>
</div>
`;

console.log(card4_3);

// Ans:- The mistake was using double quotes instead of backticks.
// We should use backticks because HTML content contains multiple lines
// and we also need variable interpolation.


//----------------------------Question => 4.4----------------------------

let bookName4_4 = "Atomic Habits";
let author4_4 = "James Clear";
let price4_4 = 450;

let bookCard4_4 = `
<div>
    <h2>${bookName4_4}</h2>
    <p>Author: ${author4_4}</p>
    <p>Price: Rs. ${price4_4}</p>
</div>
`;

console.log(bookCard4_4);


//----------------------------Question => 4.5----------------------------

let dishName4_5 = "Paneer Pizza";
let category4_5 = "Fast Food";
let price4_5 = 250;

let menuItem4_5 = `
<div>
    <h2>${dishName4_5}</h2>
    <p>Category: ${category4_5}</p>
    <p>Price: Rs. ${price4_5}</p>
</div>
`;

console.log(menuItem4_5);


//----------------------------Question => 4.6----------------------------

let employeeName4_6 = "Rahul Sharma";
let designation4_6 = "Software Developer";
let department4_6 = "IT Department";
let experience4_6 = 3;

let employeeProfile4_6 = `
<div>
    <h2>${employeeName4_6}</h2>
    <p>Designation: ${designation4_6}</p>
    <p>Department: <span>${department4_6}</span></p>
    <p>Experience: <span>${experience4_6} Years</span></p>
</div>
`;

console.log(employeeProfile4_6);


//----------------------------Question => 4.7----------------------------

let productName4_7 = "Headphones";
let price4_7 = 2000;
let discount4_7 = 20;
let stockStatus4_7 = "Available";

let discountedPrice4_7 = price4_7 - (price4_7 * discount4_7 / 100);

let productCard4_7 = `
<div>
    <h2>${productName4_7}</h2>
    <p>Original Price: Rs. ${price4_7}</p>
    <p>Discount: ${discount4_7}%</p>
    <p>Discounted Price: Rs. ${discountedPrice4_7}</p>
    <p>Stock Status: ${stockStatus4_7}</p>
</div>
`;

console.log(productCard4_7);


// =================================================================================================================================
// 5. Ternary Operator Inside Template Literals
// =================================================================================================================================

//----------------------------Question => 5.1----------------------------
// Ans:- A ternary operator inside ${} is used to check a condition and display
// different values according to the condition.
// Syntax: ${condition ? "True Value" : "False Value"}

// Example:
// let age = 20;
// console.log(`Status: ${age >= 18 ? "Adult" : "Minor"}`);

//----------------------------Question => 5.2----------------------------

let age5_2 = 17;

console.log(`Entry: ${age5_2 >= 18 ? "Allowed" : "Not Allowed"}`);

// Output
// Entry: Not Allowed


//----------------------------Question => 5.3----------------------------

let temperature5_3 = 38;

let message5_3 = `Weather: ${
    temperature5_3 > 40 ? "Very Hot" :
    temperature5_3 >= 30 ? "Hot" : "Pleasant"
}`;

console.log(message5_3);

// Output
// Weather: Hot


//----------------------------Question => 5.4----------------------------

let balance5_4 = 1000;

console.log(`Account Status: ${balance5_4 >= 500 ? "Sufficient Balance" : "Low Balance"}`);

// Output
// Account Status: Sufficient Balance


//----------------------------Question => 5.5----------------------------

let attendance5_5 = 80;

console.log(`Result: ${attendance5_5 >= 75 ? "Eligible for Exam" : "Not Eligible"}`);

// Output
// Result: Eligible for Exam


//----------------------------Question => 5.6----------------------------

let number5_6 = -10;

console.log(`Number is ${number5_6 > 0 ? "Positive" : number5_6 < 0 ? "Negative" : "Zero"}`);

// Output
// Number is Negative


//----------------------------Question => 5.7----------------------------

let marks5_7 = 85;
let studentName5_7 = "Adarsh";

console.log(`${studentName5_7}'s Result: ${
    marks5_7 >= 90 ? "Excellent" :
    marks5_7 >= 75 ? "Very Good" :
    marks5_7 >= 50 ? "Pass" : "Fail"
}`);

// Output
// Adarsh's Result: Very Good


// =================================================================================================================================
// 6. Objects & Arrays Inside Template Literals
// =================================================================================================================================

//----------------------------Question => 6.1----------------------------
// Ans:- We can access object properties inside template literals using
// dot notation (object.property).
// We can access array elements using their index numbers (array[index]).
//
// Example:
// let student = {name: "Rahul", age: 20};
// let colors = ["Red", "Blue"];
//
// console.log(`Name: ${student.name}`);
// console.log(`Color: ${colors[0]}`);
//
// We can directly use these expressions inside ${}.

//----------------------------Question => 6.2----------------------------

let employee6_2 = {
    name: "Meera",
    department: "HR"
};

console.log(`Employee: ${employee6_2.name}`);
console.log(`Department: ${employee6_2.department}`);

// Output
// Employee: Meera
// Department: HR


//----------------------------Question => 6.3----------------------------

let colors6_3 = ["Red", "Blue", "Green"];

console.log(`First Color: ${colors6_3[0]}`);
console.log(`Last Color: ${colors6_3[colors6_3.length - 1]}`);

// Output
// First Color: Red
// Last Color: Green


//----------------------------Question => 6.4----------------------------

let car6_4 = {
    brand: "BMW",
    model: "X5",
    year: 2025
};

console.log(`My car is a ${car6_4.brand} ${car6_4.model} manufactured in ${car6_4.year}.`);

// Output
// My car is a BMW X5 manufactured in 2025.


//----------------------------Question => 6.5----------------------------

let cities6_5 = ["Delhi", "Mumbai", "Pune", "Surat", "Jaipur"];

console.log(`My favourite cities are ${cities6_5.slice(0, -1).join(", ")} and ${cities6_5[cities6_5.length - 1]}.`);

// Output
// My favourite cities are Delhi, Mumbai, Pune, Surat and Jaipur.


//----------------------------Question => 6.6----------------------------

let order6_6 = {
    customerName: "Adarsh",
    product: "Laptop",
    quantity: 2,
    price: 45000
};

let totalPrice6_6 = order6_6.quantity * order6_6.price;

let orderSummary6_6 = `
Order Summary
-----------------------
Customer Name: ${order6_6.customerName}
Product: ${order6_6.product}
Quantity: ${order6_6.quantity}
Price per Item: Rs. ${order6_6.price}
Total Price: Rs. ${totalPrice6_6}
`;

console.log(orderSummary6_6);


//----------------------------Question => 6.7----------------------------

let students6_7 = [
    {
        name: "Rahul",
        branch: "CSE",
        marks: 85
    },
    {
        name: "Ananya",
        branch: "IT",
        marks: 88
    },
    {
        name: "Priya",
        branch: "ECE",
        marks: 92
    }
];

console.log(`Student Name: ${students6_7[1].name}
Branch: ${students6_7[1].branch}
Marks: ${students6_7[1].marks}`);

// Output
// Student Name: Ananya
// Branch: IT
// Marks: 88


// =================================================================================================================================
// 7. Common Mistakes in Template Literals
// =================================================================================================================================

//----------------------------Question => 7.1----------------------------
// Ans:- Backticks (`) are used to create template literals in JavaScript.
// Single quotes (' ') and double quotes (" ") cannot directly perform
// variable interpolation using ${}.
// Backticks allow us to insert variables and expressions using ${}.

//----------------------------Question => 7.2----------------------------

let name7_2 = "Rohit";

console.log(`Hello name7_2`);
console.log(`Hello ${name7_2}`);

// Output
// Hello name7_2
// Hello Rohit


//----------------------------Question => 7.3----------------------------

// let price = 500;
//
// console.log("The price is ${price}");

let price7_3 = 500;

console.log(`The price is ${price7_3}`);

// Output
// The price is 500

// Ans:- The mistake was using double quotes instead of backticks.
// Variable interpolation works inside template literals using backticks.


//----------------------------Question => 7.4----------------------------
// Ans:- The correct syntax is:
//
// let courseName = "JavaScript";
// console.log(`Course Name: ${courseName}`);


//----------------------------Question => 7.5----------------------------

// let name = "Sneha";
// let age = 21;
//
// let message = "My name is ${name}
// I am ${age} years old.";
//
// console.log(message);

let name7_5 = "Sneha";
let age7_5 = 21;

let message7_5 = `My name is ${name7_5}
I am ${age7_5} years old.`;

console.log(message7_5);

// Output
// My name is Sneha
// I am 21 years old.

// Ans:- There were two mistakes:
// 1. Double quotes were used instead of backticks.
// 2. Variable interpolation requires ${} inside backticks.


//----------------------------Question => 7.6----------------------------

let a7_6 = 40;
let b7_6 = 60;

// Incorrect statement:
// console.log(`Total: a + b`);

console.log(`Total: ${a7_6 + b7_6}`);

// Output
// Total: 100

// Ans:- The mistake was writing a + b directly without ${}.
// We must use ${} to calculate expressions inside template literals.


//----------------------------Question => 7.7----------------------------

let productName7_7 = "Headphones";
let quantity7_7 = 2;
let pricePerItem7_7 = 1500;

let totalAmount7_7 = quantity7_7 * pricePerItem7_7;

let productDetails7_7 = `Product: ${productName7_7}
Quantity: ${quantity7_7}
Price per item: Rs. ${pricePerItem7_7}
Total Amount: Rs. ${totalAmount7_7}`;

console.log(productDetails7_7);

// Output
// Product: Headphones
// Quantity: 2
// Price per item: Rs. 1500
// Total Amount: Rs. 3000


