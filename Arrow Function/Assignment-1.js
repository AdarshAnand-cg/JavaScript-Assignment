// ====================================================================================================================================
// Section 1: What Are Arrow Functions?
// ====================================================================================================================================

//----------------------------Question => 1.1----------------------------
const greet = () => {
    console.log("Hello Students!");
};
greet();

//-------------------------------Output----------------------------------
// Hello Students!


//----------------------------Question => 1.2----------------------------
// function welcome = () => {
//     console.log("Welcome to JavaScript");
// }
// welcome();

const welcome = () => {
    console.log("Welcome to JavaScript");
}
welcome();

//----------------------------Question => 1.3----------------------------
// What is an arrow function? How is it different in appearance from a normal function?
// Ans:- An Arrow Function is the Short Style Of Defining Any Function in Javascript.
// In Normal Function:- We Have To Write Function as a keyword Before naming Any Function and also middle brackets are required even for returning single value. But in case of Arrow Function just declaration using let,const and use Arrow which can also considerate return if it is about returning single Value.


//----------------------------Question => 1.4----------------------------
const sayHello = () => {console.log("Hello Students!")}
sayHello()

//----------------------------Question => 1.5----------------------------
const introduce = () => {console.log("I am learning arrow functions")}
introduce()


// ====================================================================================================================================
// Section 2: Arrow Function Syntax
// ====================================================================================================================================

//----------------------------Question => 2.1----------------------------
const add = (a, b) => {
    console.log(a + b);
};
add(15, 25);

//-------------------------------Output----------------------------------
// 40


//----------------------------Question => 2.2----------------------------
// const multiply = a, b => {
//     console.log(a * b);
// };
// multiply(4, 5);

const multiply = (a, b) => {
    console.log(a * b);
};
multiply(4, 5);

//----------------------------Question => 2.3----------------------------
// Q.> Explain the basic syntax of an arrow function and mention the purpose of each part (const, parameters, =>, and {}).
// Ans:- const functionName – Stores the function in a variable.
//       (parameters) – Values received by the function.
//       => – Indicates an arrow function.
//       { } – Contains the code that the function executes.

//----------------------------Question => 2.4----------------------------
const subtract = (a,b) => {
    console.log(a-b)
}
subtract(10,7)

//----------------------------Question => 2.5----------------------------
const sum = (k,l,m) => {
    console.log(k+l+m)
}
sum(12,13,14)

// ====================================================================================================================================
// Section 3: Arrow Functions with Different Parameters
// ====================================================================================================================================


//----------------------------Question => 3.1----------------------------
const square = num => {
    console.log(num * num);
};
square(6);

//-------------------------------Output----------------------------------
// 36


//----------------------------Question => 3.2----------------------------
// const greet = name {
//     console.log("Hello " + name);
// };
// greet("Rahul");

const Greet = (name) => {
    console.log("Hello " + name);
};
Greet("Rahul");

//----------------------------Question => 3.3----------------------------
// Q.> When are parentheses around parameters optional in an arrow function? When are they compulsory?
// Ans:- it is Optional if we have to return any single value from any function. That Means , It is Used for a single expression.

//----------------------------Question => 3.4----------------------------
const learn = () => console.log(`Learning Javascript is Fun`)


//----------------------------Question => 3.5----------------------------
// A. Without Parameters
const greet3 = () => {
    console.log("Hello Students!");
};

greet3();


// B. With One Parameter
const square3 = num => {
    console.log(num * num);
};

square3(5);


// C. With Multiple Parameters
const add3 = (a, b) => {
    console.log(a + b);
};

add3(10, 20);


// ====================================================================================================================================
//Section 4: Arrow Function with Return
// ====================================================================================================================================

//----------------------------Question => 4.1----------------------------
const multiply4 = (a, b) => {
    return a * b;
};
console.log(multiply4(7, 8));

//-------------------------------Output----------------------------------
// 56

//----------------------------Question => 4.2----------------------------
const divide = (a, b) => 
    a / b;
;
console.log(divide(20, 5));

//----------------------------Question => 4.3----------------------------
// Ans:- When return keyword is used ,we don't want curly brackets for single value .If we forget to write return and have already used the Middle brackets ,Then After Calling The Function , It returns Undefined.

//----------------------------Question => 4.4----------------------------
const square4 = (num) => num**2
console.log(square4(12))

//----------------------------Question => 4.5----------------------------
