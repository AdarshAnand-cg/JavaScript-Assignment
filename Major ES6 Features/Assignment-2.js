// =================================================================================================================================
// 1. Array Destructuring
// =================================================================================================================================

//----------------------------Question => 1.1----------------------------
// Array Destructuring is a feature in JavaScript that allows us to extract elements from an array and store them in separate variables easily.
// It reduces the need to access elements using indexes and makes code easier to read.

//----------------------------Question => 1.2----------------------------
let employee1_2 = ["Riya", 25, "Developer"];

let [name1_2, age1_2, role1_2] = employee1_2;

console.log(name1_2);
console.log(age1_2);
console.log(role1_2);

// Output
// Riya
// 25
// Developer

//----------------------------Question => 1.3----------------------------
let colors1_3 = ["Red", "Green", "Blue"];

let [first1_3, second1_3, third1_3] = colors1_3;

console.log(first1_3, second1_3, third1_3);

// Output
// Red Green Blue

//----------------------------Question => 1.4----------------------------
let product1_4 = {
    name1_4: "Laptop",
    price1_4: 60000,
    quantity1_4: 8
};

let { name1_4, price1_4, quantity1_4 } = product1_4;

console.log(name1_4, price1_4, quantity1_4);

// Output
// Laptop 60000 8

//----------------------------Question => 1.5----------------------------
let language1_5 = ["Python", "Javascript", "C++", "Java", "Rust"];

let [a1_5, b1_5, c1_5] = language1_5;

console.log(a1_5, b1_5, c1_5);

// Output
// Python Javascript C++

//----------------------------Question => 1.6----------------------------
let employee1_6 = ["Karan", "IT", 25000, "Ahmedabad"];

let [name1_6, sector1_6, price1_6, place1_6] = employee1_6;

console.log(name1_6, sector1_6, price1_6);

// Output
// Karan IT 25000

//----------------------------Question => 1.7----------------------------
let book1_7 = ["Atomic Habits", "James Clear", 450, 2018];

let [title1_7, author1_7, price1_7, year1_7] = book1_7;

console.log(`${title1_7} is written by ${author1_7}. Its price is ${price1_7} and publication year is ${year1_7}.`);

// Output
// Atomic Habits is written by James Clear. Its price is 450 and publication year is 2018.


// =================================================================================================================================
// 2. Skip Values in Array Destructuring
// =================================================================================================================================

//----------------------------Question => 2.1----------------------------
// We can skip elements in array destructuring by leaving an empty space between commas.

//----------------------------Question => 2.2----------------------------
let numbers2_2 = [10, 20, 30, 40, 50];

let [first2_2, , third2_2, , fifth2_2] = numbers2_2;

console.log(first2_2, third2_2, fifth2_2);

// Output
// 10 30 50

//----------------------------Question => 2.3----------------------------
let fruits2_3 = ["Apple", "Mango", "Orange"];

let [first2_3, , third2_3] = fruits2_3;

console.log(first2_3);
console.log(third2_3);

// Output
// Apple
// Orange

//----------------------------Question => 2.4----------------------------
let subjects2_4 = ["Maths", "Science", "English", "Computer", "Physics"];

let [first2_4, , , fourth2_4] = subjects2_4;

console.log(first2_4, fourth2_4);

// Output
// Maths Computer

//----------------------------Question => 2.5----------------------------
let person2_5 = ["Rahul", 22, "Male", "Pune", "Developer"];

let [name2_5, , , city2_5, profession2_5] = person2_5;

console.log(name2_5, city2_5, profession2_5);

// Output
// Rahul Pune Developer

//----------------------------Question => 2.6----------------------------
let details2_6 = ["Laptop", 45000, "Dell", 2, "Electronics"];

let [name2_6, , brand2_6, , category2_6] = details2_6;

console.log(name2_6, brand2_6, category2_6);

// Output
// Laptop Dell Electronics

//----------------------------Question => 2.7----------------------------
let days2_7 = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

let [first2_7, , third2_7, , fifth2_7, , seventh2_7] = days2_7;

console.log(first2_7, third2_7, fifth2_7, seventh2_7);

// Output
// Monday Wednesday Friday Sunday


// =================================================================================================================================
// 3. Default Values in Array Destructuring
// =================================================================================================================================

//----------------------------Question => 3.1----------------------------
// Default values are values assigned to variables when the corresponding array element is missing or undefined.

//----------------------------Question => 3.2----------------------------
let employee3_2 = ["Amit"];

let [name3_2, department3_2 = "IT"] = employee3_2;

console.log(name3_2);
console.log(department3_2);

// Output
// Amit
// IT

//----------------------------Question => 3.3----------------------------
let product3_3 = ["Mobile"];

let [name3_3, price3_3 = 15000] = product3_3;

console.log(name3_3);
console.log(price3_3);

// Output
// Mobile
// 15000

//----------------------------Question => 3.4----------------------------
let person3_4 = ["Rahul"];

let [name3_4, age3_4 = 20, city3_4 = "Surat"] = person3_4;

console.log(name3_4, age3_4, city3_4);

// Output
// Rahul 20 Surat

//----------------------------Question => 3.5----------------------------
let laptop3_5 = ["HP", 55000];

let [brand3_5, price3_5, ram3_5 = "8GB", storage3_5 = "512GB"] = laptop3_5;

console.log(brand3_5, price3_5, ram3_5, storage3_5);

// Output
// HP 55000 8GB 512GB

//----------------------------Question => 3.6----------------------------
let data3_6 = ["Javascript", undefined, null];

let [language3_6, version3_6 = "ES6", category3_6 = "Programming"] = data3_6;

console.log(language3_6);
console.log(version3_6);
console.log(category3_6);

// Output
// Javascript
// ES6
// null

//----------------------------Question => 3.7----------------------------
let student3_7 = ["Adarsh", 85];

let [name3_7, marks3_7, grade3_7 = "Not Assigned"] = student3_7;

console.log(name3_7, marks3_7, grade3_7);

// Output
// Adarsh 85 Not Assigned


// =================================================================================================================================
// 4. Swap Variables Using Destructuring
// =================================================================================================================================

//----------------------------Question => 4.1----------------------------
// Variable swapping means exchanging the values of two or more variables.
// We can swap variables using array destructuring without creating a third variable.

//----------------------------Question => 4.2----------------------------
let x4_2 = 50;
let y4_2 = 100;

[x4_2, y4_2] = [y4_2, x4_2];

console.log(x4_2);
console.log(y4_2);

// Output
// 100
// 50

//----------------------------Question => 4.3----------------------------
let a4_3 = 15;
let b4_3 = 25;

[a4_3, b4_3] = [b4_3, a4_3];

console.log(a4_3, b4_3);

// Output
// 25 15

//----------------------------Question => 4.4----------------------------
let firstName4_4 = "Adarsh";
let lastName4_4 = "Anand";

[firstName4_4, lastName4_4] = [lastName4_4, firstName4_4];

console.log(firstName4_4, lastName4_4);

// Output
// Anand Adarsh

//----------------------------Question => 4.5----------------------------
let a4_5 = 10;
let b4_5 = 20;
let c4_5 = 30;

[a4_5, b4_5, c4_5] = [c4_5, a4_5, b4_5];

console.log(a4_5, b4_5, c4_5);

// Output
// 30 10 20

//----------------------------Question => 4.6----------------------------
let x4_6 = 5;
let y4_6 = 10;
let z4_6 = 15;

[x4_6, z4_6] = [z4_6, x4_6];

console.log(x4_6, y4_6, z4_6);

// Output
// 15 10 5

//----------------------------Question => 4.7----------------------------
let player1_4_7 = 50;
let player2_4_7 = 70;
let player3_4_7 = 90;

[player1_4_7, player2_4_7, player3_4_7] = [player3_4_7, player1_4_7, player2_4_7];

console.log(player1_4_7, player2_4_7, player3_4_7);

// Output
// 90 50 70


// =================================================================================================================================
// 5. Rest Operator in Array Destructuring
// =================================================================================================================================

//----------------------------Question => 5.1----------------------------
// The rest operator (...) allows us to collect the remaining elements of an array into another array.

//----------------------------Question => 5.2----------------------------
let numbers5_2 = [5, 10, 15, 20, 25];

let [first5_2, second5_2, ...remaining5_2] = numbers5_2;

console.log(first5_2);
console.log(second5_2);
console.log(remaining5_2);

// Output
// 5
// 10
// [15, 20, 25]

//----------------------------Question => 5.3----------------------------
let subjects5_3 = ["Maths", "English", "Science", "Computer"];

let [first5_3, ...remaining5_3] = subjects5_3;

console.log(first5_3);
console.log(remaining5_3);

// Output
// Maths
// ["English", "Science", "Computer"]

//----------------------------Question => 5.4----------------------------
let cities5_4 = ["Ahmedabad", "Surat", "Mumbai", "Pune", "Delhi", "Jaipur"];

let [city1_5_4, city2_5_4, ...remaining5_4] = cities5_4;

console.log(city1_5_4, city2_5_4);
console.log(remaining5_4);

// Output
// Ahmedabad Surat
// ["Mumbai", "Pune", "Delhi", "Jaipur"]

//----------------------------Question => 5.5----------------------------
let marks5_5 = [85, 90, 78, 92, 88, 95];

let [first5_5, ...remaining5_5] = marks5_5;

console.log(first5_5);
console.log(remaining5_5);

// Output
// 85
// [90, 78, 92, 88, 95]

//----------------------------Question => 5.6----------------------------
let students5_6 = ["Amit", "Riya", "Karan", "Neha", "Rahul", "Priya", "Mehul", "Diya"];

let [first5_6, second5_6, third5_6, ...remaining5_6] = students5_6;

console.log(first5_6, second5_6, third5_6);
console.log(remaining5_6);

// Output
// Amit Riya Karan
// ["Neha", "Rahul", "Priya", "Mehul", "Diya"]

//----------------------------Question => 5.7----------------------------
let products5_7 = ["Laptop", "Mobile", "Tablet", "Keyboard", "Mouse", "Monitor"];

let [mainProduct5_7, secondaryProduct5_7, ...otherProducts5_7] = products5_7;

console.log(mainProduct5_7);
console.log(secondaryProduct5_7);
console.log(otherProducts5_7);

// Output
// Laptop
// Mobile
// ["Tablet", "Keyboard", "Mouse", "Monitor"]


// =================================================================================================================================
// 6. Object Destructuring
// =================================================================================================================================

//----------------------------Question => 6.1----------------------------
// Object destructuring allows us to extract properties from an object and store them in separate variables.
// Array destructuring uses [] and follows positions, whereas object destructuring uses {} and follows property names.

//----------------------------Question => 6.2----------------------------
let car6_2 = {
    brand: "Toyota",
    model: "Fortuner",
    year: 2024
};

let { brand: brand6_2, model: model6_2, year: year6_2 } = car6_2;

console.log(brand6_2);
console.log(model6_2);
console.log(year6_2);

// Output
// Toyota
// Fortuner
// 2024

//----------------------------Question => 6.3----------------------------
let employee6_3 = {
    name: "Rohan",
    salary: 35000,
    department: "Sales"
};

let { name: name6_3, salary: salary6_3, department: department6_3 } = employee6_3;

console.log(name6_3, salary6_3, department6_3);

// Output
// Rohan 35000 Sales

//----------------------------Question => 6.4----------------------------
let mobile6_4 = {
    brand: "Samsung",
    model: "S24",
    price: 75000,
    color: "Black"
};

let { brand: brand6_4, model: model6_4, price: price6_4, color: color6_4 } = mobile6_4;

console.log(brand6_4, model6_4, price6_4, color6_4);

// Output
// Samsung S24 75000 Black

//----------------------------Question => 6.5----------------------------
let person6_5 = {
    name: "Neha",
    age: 22,
    city: "Vadodara",
    profession: "Designer",
    country: "India"
};

let { name: name6_5, city: city6_5 } = person6_5;

console.log(name6_5, city6_5);

// Output
// Neha Vadodara

//----------------------------Question => 6.6----------------------------
let course6_6 = {
    courseName: "Full Stack Development",
    duration: "6 Months",
    fees: 30000,
    mode: "Online"
};

let { mode: mode6_6, fees: fees6_6, courseName: courseName6_6 } = course6_6;

console.log(courseName6_6, fees6_6, mode6_6);

// Output
// Full Stack Development 30000 Online

//----------------------------Question => 6.7----------------------------
let movie6_7 = {
    name: "Inception",
    director: "Christopher Nolan",
    rating: 8.8,
    releaseYear: 2010
};

let {
    name: name6_7,
    director: director6_7,
    rating: rating6_7,
    releaseYear: releaseYear6_7
} = movie6_7;

console.log(`${name6_7} was directed by ${director6_7}. It has a rating of ${rating6_7} and was released in ${releaseYear6_7}.`);

// Output
// Inception was directed by Christopher Nolan. It has a rating of 8.8 and was released in 2010.


// =================================================================================================================================
// 7. Rename Variables in Object Destructuring
// =================================================================================================================================

//----------------------------Question => 7.1----------------------------
// Variable renaming allows us to extract an object's property into a variable with a different name.
// Syntax: let { propertyName: newVariableName } = object;

//----------------------------Question => 7.2----------------------------
let user7_2 = {
    name: "Dhruv",
    age: 24
};

let { name: userName7_2, age: userAge7_2 } = user7_2;

console.log(userName7_2);
console.log(userAge7_2);

// Output
// Dhruv
// 24

//----------------------------Question => 7.3----------------------------
let product7_3 = {
    name: "Keyboard",
    price: 1200
};

let { name: productName7_3, price: productPrice7_3 } = product7_3;

console.log(productName7_3);
console.log(productPrice7_3);

// Output
// Keyboard
// 1200

//----------------------------Question => 7.4----------------------------
let customer7_4 = {
    name: "Priya",
    city: "Rajkot",
    age: 25
};

let { name: customerName7_4, city: customerCity7_4 } = customer7_4;

console.log(customerName7_4, customerCity7_4);

// Output
// Priya Rajkot

//----------------------------Question => 7.5----------------------------
let teacher7_5 = {
    name: "Rahul",
    subject: "Mathematics",
    experience: 5
};

let {
    name: teacherName7_5,
    subject: subjectName7_5,
    experience: yearsOfExperience7_5
} = teacher7_5;

console.log(teacherName7_5, subjectName7_5, yearsOfExperience7_5);

// Output
// Rahul Mathematics 5

//----------------------------Question => 7.6----------------------------
let laptop7_6 = {
    brand: "Lenovo",
    price: 65000,
    processor: "Intel i7",
    ram: "16GB"
};

let {
    brand: laptopBrand7_6,
    price: laptopPrice7_6,
    processor: cpu7_6,
    ram: memory7_6
} = laptop7_6;

console.log(laptopBrand7_6, laptopPrice7_6, cpu7_6, memory7_6);

// Output
// Lenovo 65000 Intel i7 16GB

//----------------------------Question => 7.7----------------------------
let student7_7 = {
    name: "Adarsh"
};

let teacher7_7 = {
    name: "Rahul"
};

let { name: studentName7_7 } = student7_7;
let { name: teacherName7_7 } = teacher7_7;

console.log(studentName7_7);
console.log(teacherName7_7);

// Output
// Adarsh
// Rahul


// =================================================================================================================================
// 8. Default Values in Object Destructuring
// =================================================================================================================================

//----------------------------Question => 8.1----------------------------
// Default values in object destructuring allow us to assign a value to a variable when the corresponding property is missing or undefined.

//----------------------------Question => 8.2----------------------------
let employee8_2 = {
    name: "Kunal"
};

let { name: name8_2, salary: salary8_2 = 25000 } = employee8_2;

console.log(name8_2);
console.log(salary8_2);

// Output
// Kunal
// 25000

//----------------------------Question => 8.3----------------------------
let user8_3 = {
    username: "admin"
};

let { username: username8_3, role: role8_3 = "Admin" } = user8_3;

console.log(username8_3);
console.log(role8_3);

// Output
// admin
// Admin

//----------------------------Question => 8.4----------------------------
let student8_4 = {
    name: "Adarsh",
    branch: "CSE"
};

let { name: name8_4, branch: branch8_4, semester: semester8_4 = 3 } = student8_4;

console.log(name8_4, branch8_4, semester8_4);

// Output
// Adarsh CSE 3

//----------------------------Question => 8.5----------------------------
let order8_5 = {
    product: "Headphones",
    quantity: 2
};

let {
    product: product8_5,
    quantity: quantity8_5,
    deliveryStatus: deliveryStatus8_5 = "Pending"
} = order8_5;

console.log(product8_5, quantity8_5, deliveryStatus8_5);

// Output
// Headphones 2 Pending

//----------------------------Question => 8.6----------------------------
let user8_6 = {
    name: "Aarav",
    city: null
};

let {
    name: name8_6,
    city: city8_6 = "Ahmedabad",
    country: country8_6 = "India"
} = user8_6;

console.log(name8_6);
console.log(city8_6);
console.log(country8_6);

// Output
// Aarav
// null
// India

//----------------------------Question => 8.7----------------------------
let event8_7 = {
    eventName: "Annual Function",
    location: "Ahmedabad"
};

let {
    eventName: eventName8_7,
    location: location8_7,
    date: date8_7 = "Not Announced",
    organizer: organizer8_7 = "College Committee"
} = event8_7;

console.log(eventName8_7);
console.log(location8_7);
console.log(date8_7);
console.log(organizer8_7);

// Output
// Annual Function
// Ahmedabad
// Not Announced
// College Committee


// =================================================================================================================================
// 9. Nested Object Destructuring
// =================================================================================================================================

//----------------------------Question => 9.1----------------------------
// Nested object destructuring allows us to extract properties from objects that are inside another object.

//----------------------------Question => 9.2----------------------------
let employee9_2 = {
    name: "Mehul",
    address: {
        city: "Surat",
        state: "Gujarat"
    }
};

let { address: { city: city9_2, state: state9_2 } } = employee9_2;

console.log(city9_2);
console.log(state9_2);

// Output
// Surat
// Gujarat

//----------------------------Question => 9.3----------------------------
let company9_3 = {
    name: "Tech Solutions",
    location: {
        city: "Pune",
        country: "India"
    }
};

let { location: { city: city9_3 } } = company9_3;

console.log(city9_3);

// Output
// Pune

//----------------------------Question => 9.4----------------------------
let employee9_4 = {
    name: "Ravi",
    address: {
        street: "MG Road",
        city: "Ahmedabad"
    }
};

let { address: { street: street9_4, city: city9_4 } } = employee9_4;

console.log(street9_4, city9_4);

// Output
// MG Road Ahmedabad

//----------------------------Question => 9.5----------------------------
let school9_5 = {
    schoolName: "Arvon International School",

    principal: {
        name: "Rahul",
        experience: 15
    },

    location: {
        city: "Ahmedabad",
        state: "Gujarat"
    }
};

let {
    principal: { name: principalName9_5, experience: experience9_5 },
    location: { city: city9_5 }
} = school9_5;

console.log(principalName9_5, experience9_5, city9_5);

// Output
// Rahul 15 Ahmedabad

//----------------------------Question => 9.6----------------------------
let product9_6 = {
    name: "Smart TV",

    specifications: {
        screen: "55 inches",
        resolution: "4K",

        connectivity: {
            wifi: true,
            bluetooth: true
        }
    }
};

let {
    name: name9_6,
    specifications: {
        screen: screen9_6,
        resolution: resolution9_6,
        connectivity: {
            wifi: wifi9_6,
            bluetooth: bluetooth9_6
        }
    }
} = product9_6;

console.log(name9_6);
console.log(screen9_6);
console.log(resolution9_6);
console.log(wifi9_6);
console.log(bluetooth9_6);

// Output
// Smart TV
// 55 inches
// 4K
// true
// true

//----------------------------Question => 9.7----------------------------
let college9_7 = {
    collegeName: "ABC College",

    department: {
        departmentName: "Computer Science",
        hod: "Mr. Sharma"
    },

    contact: {
        email: "abc@gmail.com",
        phone: 9876543210
    }
};

let {
    collegeName: collegeName9_7,
    department: {
        departmentName: departmentName9_7,
        hod: hod9_7
    },
    contact: {
        email: email9_7,
        phone: phone9_7
    }
} = college9_7;

console.log(collegeName9_7);
console.log(departmentName9_7);
console.log(hod9_7);
console.log(email9_7);
console.log(phone9_7);

// Output
// ABC College
// Computer Science
// Mr. Sharma
// abc@gmail.com
// 9876543210


// =================================================================================================================================
// 10. Destructuring in Function Parameters
// =================================================================================================================================

//----------------------------Question => 10.1----------------------------
// Destructuring in function parameters allows us to extract properties directly from an object passed to a function.
// It makes code shorter because we do not need to access each property separately using dot notation.

//----------------------------Question => 10.2----------------------------
function display10_2({ name, city }) {
    console.log(`${name} lives in ${city}`);
}

display10_2({
    name: "Ishita",
    city: "Mumbai"
});

// Output
// Ishita lives in Mumbai

//----------------------------Question => 10.3----------------------------
function showProduct10_3({ name, price }) {
    console.log(name);
    console.log(price);
}

showProduct10_3({
    name: "Laptop",
    price: 50000
});

// Output
// Laptop
// 50000

//----------------------------Question => 10.4----------------------------
function showEmployee10_4({ name, department, salary }) {
    console.log(name);
    console.log(department);
    console.log(salary);
}

showEmployee10_4({
    name: "Karan",
    department: "IT",
    salary: 35000
});

// Output
// Karan
// IT
// 35000

//----------------------------Question => 10.5----------------------------
function displayBook10_5({ title, author, price }) {
    console.log(`Book: ${title}`);
    console.log(`Author: ${author}`);
    console.log(`Price: ${price}`);
}

displayBook10_5({
    title: "Atomic Habits",
    author: "James Clear",
    price: 450
});

// Output
// Book: Atomic Habits
// Author: James Clear
// Price: 450

//----------------------------Question => 10.6----------------------------
function calculateBill10_6({ price, quantity, discount }) {

    let total10_6 = price * quantity;

    let finalBill10_6 = total10_6 - discount;

    console.log(finalBill10_6);
}

calculateBill10_6({
    price: 1000,
    quantity: 3,
    discount: 500
});

// Output
// 2500

//----------------------------Question => 10.7----------------------------
function displayStudent10_7({
    name,
    branch,
    address: { city, state }
}) {
    console.log(name);
    console.log(branch);
    console.log(city);
    console.log(state);
}

displayStudent10_7({
    name: "Adarsh",
    branch: "CSE",

    address: {
        city: "Muzaffarpur",
        state: "Bihar"
    }
});

// Output
// Adarsh
// CSE
// Muzaffarpur
// Bihar


