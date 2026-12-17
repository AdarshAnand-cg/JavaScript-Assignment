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
const fun = (marks) => marks >= 40 ?"Pass" : "Fail"
console.log(fun(51))


// ====================================================================================================================================
// Section 5: Implicit Return (Short Arrow Function)
// ====================================================================================================================================

//----------------------------Question => 5.1----------------------------
const double = num => num * 2;
console.log(double(12));

//-------------------------------Output----------------------------------
// 24


//----------------------------Question => 5.2----------------------------
// const add = (a, b) => return a + b;
// console.log(add(10, 15));

const add5_2 = (a, b) => a + b;
console.log(add5_2(10, 15));

//-------------------------------Output----------------------------------
// 25


//----------------------------Question => 5.3----------------------------
// Q.> What is implicit return in arrow functions? How is it different from using curly braces and the return keyword?
// Ans:- Implicit Return means that an Arrow Function automatically returns a value without using the return keyword.
// In Implicit Return:- We Don't Need Curly Brackets and return keyword for a single expression.
// In Normal Return:- We Have To Use Curly Brackets and return keyword to return any value.


//----------------------------Question => 5.4----------------------------
const square5_4 = (num) => num * num;
console.log(square5_4(5));

//-------------------------------Output----------------------------------
// 25


//----------------------------Question => 5.5----------------------------
const average = (a, b) => (a + b) / 2;
console.log(average(10, 20));

//-------------------------------Output----------------------------------
// 15


// ====================================================================================================================================
// Section 6: Returning an Object in Arrow Functions
// ====================================================================================================================================

//----------------------------Question => 6.1----------------------------
const getStudent6_1 = () => ({
    name: "Rahul",
    age: 20
});
console.log(getStudent6_1());

//-------------------------------Output----------------------------------
// { name: 'Rahul', age: 20 }


//----------------------------Question => 6.2----------------------------
// const getStudent = () => {
//     name: "Rahul",
//     age: 20
// };
// console.log(getStudent());

const getStudent6_2 = () => ({
    name: "Rahul",
    age: 20
});
console.log(getStudent6_2());

//-------------------------------Output----------------------------------
// { name: 'Rahul', age: 20 }


//----------------------------Question => 6.3----------------------------
// Q.> Why do we need to wrap an object in parentheses () when using implicit return in an arrow function?
// Ans:- We Need To Wrap An Object In Parentheses () Because Javascript Considers Curly Brackets As The Function Body.
// Parentheses Tell Javascript That We Are Returning An Object Instead Of Writing A Function Body.


//----------------------------Question => 6.4----------------------------
const createBook = () => ({
    title: "JavaScript Basics",
    author: "John"
});
console.log(createBook());

//-------------------------------Output----------------------------------
// { title: 'JavaScript Basics', author: 'John' }


//----------------------------Question => 6.5----------------------------
const getUser = () => ({
    id: 101,
    name: "Krishna"
});
console.log(getUser());

//-------------------------------Output----------------------------------
// { id: 101, name: 'Krishna' }


// ====================================================================================================================================
// Section 7: Arrow Functions with Default Parameters
// ====================================================================================================================================

//----------------------------Question => 7.1----------------------------
const greet7_1 = (name = "Guest") => {
    console.log("Hello " + name);
};
greet7_1();
greet7_1("Arjun");

//-------------------------------Output----------------------------------
// Hello Guest
// Hello Arjun


//----------------------------Question => 7.2----------------------------
// const greet = (name = "Guest") {
//     console.log("Hello " + name);
// };
// greet();

const greet7_2 = (name = "Guest") => {
    console.log("Hello " + name);
};
greet7_2();

//-------------------------------Output----------------------------------
// Hello Guest


//----------------------------Question => 7.3----------------------------
// Q.> What are default parameters in an arrow function? When does the default value get used?
// Ans:- Default Parameters Are The Values Which Are Already Assigned To Parameters In A Function.
// The Default Value Is Used When We Call The Function Without Passing Any Argument Or When We Pass Undefined.


//----------------------------Question => 7.4----------------------------
const welcome7 = (name = "Student") => {
    console.log("Welcome, " + name + "!");
};
welcome7();
welcome7("Rahul");

//-------------------------------Output----------------------------------
// Welcome, Student!
// Welcome, Rahul!


//----------------------------Question => 7.5----------------------------
const sum7_5 = (a, b = 10) => a + b;
console.log(sum7_5(5));
console.log(sum7_5(5, 15));

//-------------------------------Output----------------------------------
// 15
// 20

// ====================================================================================================================================
// section 8 => Arrow Functions with Array Methods[A. forEach()]
// ====================================================================================================================================

//-------------------------------Question-8A.1----------------------------------
const numbers8_1 = [10, 20, 30, 40];

numbers8_1.forEach(num => {
    console.log(num);
});
// Output
// 10
// 20
// 30
// 40

//-------------------------------Question-8A.2----------------------------------

const numbers8_2 = [5, 10, 15];

numbers8_2.forEach(num => {          // Adding '=>' , for the purppose of arrow function
    console.log(num * 2);
});

//-------------------------------Question-8A.3----------------------------------
// The Purpose of forEach() is to access each and every element of any array one by one.

//-------------------------------Question-8A.4----------------------------------
const fruits = ["Apple", "Banana", "Mango"];
fruits.forEach(ele => {
    console.log(ele)
})

//-------------------------------Question-8A.5----------------------------------
array8_5 = [2, 4, 6, 8]
array8_5.forEach(num => {
    console.log(num**2)
})

//-------------------------------Question-8A.6----------------------------------
const students8_6 = [
    { name: "Jenil", marks: 85 },
    { name: "Krishna", marks: 92 },
    { name: "Arjun", marks: 78 },
    { name: "Rahul", marks: 95 }
];

students8_6.forEach(student => {
    console.log(`${student.name} scored ${student.marks} marks`)
})

//-------------------------------Question-8A.7----------------------------------
const cart = {
    id: 101,
    items: [
        { product: "Laptop", price: 45000, quantity: 1 },
        { product: "Mouse", price: 800, quantity: 2 },
        { product: "Keyboard", price: 1500, quantity: 1 }
    ]
};

cart["items"].forEach(item => {
    console.log(`The Total Proce of ${item.product} is ₹${item.price*item.quantity} `)
})

// ====================================================================================================================================
// section 8 => Arrow Functions with Array Methods[B. map()]
// ====================================================================================================================================

//-------------------------------Question-8B.1----------------------------------
const numbers = [1, 2, 3, 4];

const squares = numbers.map(num => num * num);

console.log(squares);

// Output
`1
 4
 9
 16
`

//-------------------------------Question-8B.2----------------------------------

const numbers8B_2 = [10, 20, 30];

const result = numbers8B_2.map(num => num + 5);
console.log(result);
// Output
// [ 15, 25, 35 ]
//-------------------------------Question-8B.3----------------------------------
// forEach() =>It does not return a new array. It is mainly used to perform an action for each element.
// map() =>It is used to create a new array by performing an operation on every element of the original array.

//-------------------------------Question-8B.4----------------------------------
const numbers8B_4 = [5, 10, 15, 20]
const num8B_4 = numbers8B_4.map(num =>(num + 10)); 
console.log(num8B_4)
// Output
// [ 15, 20, 25, 30 ]

//-------------------------------Question-8B.5----------------------------------
const name8B_5 = ["rahul", "krishna", "arjun"]
const name_8 = name8B_5.map(naam => naam.toUpperCase())
console.log(name_8)

//-------------------------------Question-8B.6----------------------------------
const movies = [
    { title: "Inception", rating: 8.8 },
    { title: "Interstellar", rating: 8.6 },
    { title: "The Dark Knight", rating: 9.0 },
    { title: "Tenet", rating: 7.5 }
];

const movies8 = movies.map(names => names.title.toUpperCase())
console.log(movies8)


//-------------------------------Question-8B.7----------------------------------
const students8B_7 = [
    { name: "Jenil", marks: 85 },
    { name: "Krishna", marks: 92 },
    { name: "Arjun", marks: 78 },
    { name: "Rahul", marks: 95 }
];

const updatedStudents8B_7 = students8B_7.map(student => ({
    name: student.name,
    updatedMarks: student.marks + 5
}));

console.log(updatedStudents8B_7);

// Output
// [
//     { name: 'Jenil', updatedMarks: 90 },
//     { name: 'Krishna', updatedMarks: 97 },
//     { name: 'Arjun', updatedMarks: 83 },
//     { name: 'Rahul', updatedMarks: 100 }
// ]


// ====================================================================================================================================
// Section 8 => Arrow Functions with Array Methods[C. filter()]
// ====================================================================================================================================

//-------------------------------Question-8C.1----------------------------------
const numbers8C_1 = [10, 15, 20, 25, 30];

const result8C_1 = numbers8C_1.filter(num => num >= 20);

console.log(result8C_1);

// Output
// [ 20, 25, 30 ]


//-------------------------------Question-8C.2----------------------------------

// const numbers = [5, 12, 18, 7, 25];
// const result = numbers.filter(num => {
//     num > 10;
// });
// console.log(result);

const numbers8C_2 = [5, 12, 18, 7, 25];

const result8C_2 = numbers8C_2.filter(num => {
    return num > 10;
});

console.log(result8C_2);

// Output
// [ 12, 18, 25 ]


//-------------------------------Question-8C.3----------------------------------
// Q.> What is the purpose of the filter() method? What does it return?

// Ans:- The Purpose of filter() Method is to Select Those Elements From An Array
//       Which Satisfy A Given Condition.
//       It Returns A New Array Containing Only The Elements Which Match The Condition.
//       It Does Not Change The Original Array.


//-------------------------------Question-8C.4----------------------------------
const numbers8C_4 = [11, 14, 17, 20, 23, 26];

const evenNumbers8C_4 = numbers8C_4.filter(num => num % 2 === 0);

console.log(evenNumbers8C_4);

// Output
// [ 14, 20, 26 ]


//-------------------------------Question-8C.5----------------------------------
const marks8C_5 = [75, 88, 92, 60, 85, 70];

const result8C_5 = marks8C_5.filter(mark => mark > 80);

console.log(result8C_5);

// Output
// [ 88, 92, 85 ]


//-------------------------------Question-8C.6----------------------------------
const movies8C_6 = [
    { title: "Inception", rating: 8.8 },
    { title: "Interstellar", rating: 8.6 },
    { title: "The Dark Knight", rating: 9.0 },
    { title: "Tenet", rating: 7.5 }
];

const topMovies8C_6 = movies8C_6.filter(movie => movie.rating >= 8.5);

console.log(topMovies8C_6);

// Output
// [
//     { title: 'Inception', rating: 8.8 },
//     { title: 'Interstellar', rating: 8.6 },
//     { title: 'The Dark Knight', rating: 9 }
// ]


//-------------------------------Question-8C.7----------------------------------
const cart8C_7 = {
    id: 101,
    items: [
        { product: "Laptop", price: 45000, quantity: 1 },
        { product: "Mouse", price: 800, quantity: 2 },
        { product: "Keyboard", price: 1500, quantity: 1 },
        { product: "Headphones", price: 2500, quantity: 1 }
    ]
};

const result8C_7 = cart8C_7.items.filter(item => item.price * item.quantity > 2000);

console.log(result8C_7);

// Output
// [
//     { product: 'Laptop', price: 45000, quantity: 1 },
//     { product: 'Headphones', price: 2500, quantity: 1 }
// ]

// ====================================================================================================================================
// Section 8 => Arrow Functions with Array Methods[D. reduce()]
// ====================================================================================================================================

//-------------------------------Question-8D.1----------------------------------
const fruits8D = ["Apple", "Banana", "Mango", "Apple", "Orange"];

const result8D = fruits8D.reduce((acc, fruit) => {
    return acc + fruit + " ";
}, "");

console.log(result8D);

// Output
// Apple Banana Mango Apple Orange

//-------------------------------Question-8D.2----------------------------------
const numbers8D = [5, 10, 15, 20];

const total8D = numbers8D.reduce((sum, num) => {
    return sum + num;   //return keyword is inserted for debugging 
}, 0);

console.log(total8D);
// Output :- 5+10+15+20
// 50

//-------------------------------Question-8D.3----------------------------------
// The Purpose of reduce method is to find any output which is single value from any array like counting any characters or frequency of value

//-------------------------------Question-8D.4----------------------------------
const str = "CodingGita"
let letters = str.split("")
let output = letters.reduce((acc,curr) => {acc[curr] == undefined ? acc[curr] = 1 : acc[curr] += 1
    return acc
},{})

for(let key in output){
    console.log(`${key} : ${output[key]}`)
}

//-------------------------------Question-8D.5----------------------------------
let array8D = [2, 3, 4, 5]
let product8D = array8D.reduce((acc,curr) => acc * curr ,1)
console.log(product8D)

//-------------------------------Question-8D.6----------------------------------
const cart8D = {
    id: 101,
    items: [
        { product: "Laptop", price: 45000, quantity: 1 },
        { product: "Mouse", price: 800, quantity: 2 },
        { product: "Keyboard", price: 1500, quantity: 1 },
        { product: "Headphones", price: 2500, quantity: 1 }
    ]
};

let total8D_6 = cart8D.items.reduce((acc,curr) => {acc += curr.price * curr.quantity
    return acc
},0)
console.log(total8D_6)

//-------------------------------Question-8D.7----------------------------------
const data = {
    movies: [
        { name: "Dangal", rating: 8.3, yearOfRelease: 2016 },
        { name: "Inception", rating: 8.8, yearOfRelease: 2010 },
        { name: "3 Idiots", rating: 8.4, yearOfRelease: 2009 },
        { name: "Interstellar", rating: 8.7, yearOfRelease: 2014 },
        { name: "Avatar", rating: 7.9, yearOfRelease: 2009 }
    ]
};

let output8D = data.movies.reduce((acc,curr) => {!acc[curr.yearOfRelease] ? acc[curr.yearOfRelease] = [] : null
    acc[curr.yearOfRelease].push(curr.name)
    return acc  
},{})

for(key in output8D){
    console.log(key," : ",String(output8D[key]))
}


// EXTRAS
let numbersE = [1, 2, 3, 2, 4, 1, 2, 5, 3, 1];
let output1E = numbersE.reduce((acc,curr) => {!acc[curr] ? acc[curr] = 1 : acc[curr] += 1
    return acc
},{})
for( i in output1E){
    console.log(i + ":" + output1E[i]  )
}

let numbers2E = [45, 12, 89, 34, 67, 5, 100, 23];
let output2E = numbers2E.reduce((acc,curr) => {
    if(curr > acc.max){
        acc.max = curr
    }
    if(curr < acc.min){
        acc.min = curr
    }
},{
    max: numbers2E[0],
    min: numbers2E[0]
})
console.log(output2E)

let students = [
  { name: "Aman", grade: "A" },
  { name: "Rahul", grade: "B" },
  { name: "Priya", grade: "A" },
  { name: "Neha", grade: "C" },
  { name: "Rohit", grade: "B" }
];

let outputE = students.reduce((acc,curr) => {!acc[curr.grade] ? acc[curr.grade] = [] : null
    acc[curr.grade].push(curr.name)
    return acc
},{})
console.log(outputE)
