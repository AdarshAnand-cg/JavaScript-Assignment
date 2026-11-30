
// ====================================================================================================================================
// Section 1: Primitive Types vs Reference Types
// ====================================================================================================================================

//----------------------------Question => 1.1----------------------------
let num1_1 = 10;
let num2_1 = num1_1;

num2_1 = 25;

console.log("num1:", num1_1); // 10
console.log("num2:", num2_1); // 25

// Here num1_1 does not change because primitive values are copied separately into another variable.


//----------------------------Question => 1.2----------------------------
let str1_2 = "Hello";
let str2_2 = str1_2;

str2_2 = "JavaScript";

console.log("str1:", str1_2); // Hello
console.log("str2:", str2_2); // JavaScript

// Both variables do not share the same value because strings are primitive data types and their values are copied separately.


//----------------------------Question => 1.3----------------------------
let bool1_3 = true;
let bool2_3 = bool1_3;

bool2_3 = false;

console.log("bool1:", bool1_3); // true
console.log("bool2:", bool2_3); // false

// This shows that primitive values are copied independently, so changing one variable does not affect another variable.


//----------------------------Question => 1.4----------------------------
let value1_4 = 100;
let value2_4 = value1_4;

value2_4 = 200;

console.log("Original Value:", value1_4); // 100
console.log("Copied Value:", value2_4); // 200

// When we store a primitive value, its actual value gets copied into another variable.
// When we store an object reference, its reference gets copied instead of creating a new object.


// ====================================================================================================================================
// Section 2: Objects Are Stored by Reference
// ====================================================================================================================================

//----------------------------Question => 2.1----------------------------
let student2_1 = {
    name: "Adarsh",
    age: 19
};

let studentCopy2_1 = student2_1;

console.log("student:", student2_1);
console.log("studentCopy:", studentCopy2_1);

// Both variables hold the reference of the same object in memory, not two different objects.


//----------------------------Question => 2.2----------------------------
let student2_2 = {
    name: "Rahul",
    age: 20,
    course: "B.Tech"
};

let studentCopy2_2 = student2_2;
let studentTemp2_2 = student2_2;

studentTemp2_2.age = 21;

console.log("Student:", student2_2);

// The change is visible because all three variables are pointing towards the same object in memory.


//----------------------------Question => 2.3----------------------------
var student2_3 = {
    name: "Vikram",
    age: 19
};

var temp2_3 = student2_3;

console.log("student:", student2_3);
console.log("temp:", temp2_3);

// Memory Situation:
//
// student ---------
//                  |
//                  |----> { name: "Vikram", age: 19 }
//                  |
// temp ------------
//
// Both variables contain the reference of the same object.
// The actual object is stored separately in memory.


//----------------------------Question => 2.4----------------------------
let student2_4 = {
    name: "Aman",
    age: 18,
    course: "B.Tech"
};

let studentCopy2_4 = student2_4;
let studentTemp2_4 = student2_4;

studentCopy2_4.name = "Adarsh";
studentTemp2_4.age = 19;

student2_4.course = "Computer Science";

console.log("Final Student Object:", student2_4);

// All the changes are visible because all three variables are pointing towards the same object.


// ====================================================================================================================================
// Section 3: Copying Objects Does NOT Create a New Object
// ====================================================================================================================================

//----------------------------Question => 3.1----------------------------
let student3_1 = {
    name: "Adarsh",
    marks: 85
};

let studentCopy3_1 = student3_1;

studentCopy3_1.marks = 95;

console.log("student:", student3_1);
console.log("studentCopy:", studentCopy3_1);

// No new object was created because both variables are pointing towards the same object.


//----------------------------Question => 3.2----------------------------
let student3_2 = {
    name: "Rahul",
    marks: 80
};

let studentCopy3_2 = student3_2;

studentCopy3_2.marks = 90;

console.log("student:", student3_2);
console.log("studentCopy:", studentCopy3_2);

// Only one object exists in memory because simple assignment copies the reference, not the complete object.


//----------------------------Question => 3.3----------------------------
let student3_3 = {
    name: "Aman",
    marks: 75
};

let studentCopy3_3 = student3_3;

studentCopy3_3 = {
    name: "Adarsh",
    marks: 95
};

console.log("Original Student:", student3_3);
console.log("New Student:", studentCopy3_3);

// Now studentCopy3_3 points towards a new object.
// The original object is not changed because we assigned a completely new object to studentCopy3_3.


//----------------------------Question => 3.4----------------------------

// Primitive Value Example
let num3_4 = 10;
let numCopy3_4 = num3_4;

numCopy3_4 = 20;

console.log("Original Number:", num3_4); // 10
console.log("Copied Number:", numCopy3_4); // 20


// Object Example
let student3_4 = {
    name: "Adarsh",
    marks: 80
};

let studentCopy3_4 = student3_4;

studentCopy3_4.marks = 100;

console.log("Original Object:", student3_4);
console.log("Copied Object:", studentCopy3_4);

// In primitive values, the actual value is copied.
// In objects, the reference of the object is copied.


// ====================================================================================================================================
// Section 4: Changes Through Any Reference Affect the Same Object
// ====================================================================================================================================

//----------------------------Question => 4.1----------------------------
let student4_1 = {
    name: "Rahul",
    marks: 70
};

let studentCopy4_1 = student4_1;

student4_1.name = "Adarsh";
studentCopy4_1.marks = 95;

console.log("Final Student:", student4_1);

// Both changes are present because both variables refer to the same object.


//----------------------------Question => 4.2----------------------------
var s1_4_2 = {
    name: "Arvind",
    marks: 78
};

var s2_4_2 = s1_4_2;

s1_4_2.name = "Adarsh";
s2_4_2.marks = 90;

console.log("s1:", s1_4_2);
console.log("s2:", s2_4_2);

// Both variables show the updated values because they point towards the same object.


//----------------------------Question => 4.3----------------------------
let student4_3 = {
    name: "Aman",
    course: "BCA",
    marks: 75
};

let studentCopy4_3 = student4_3;
let studentTemp4_3 = student4_3;

student4_3.name = "Adarsh";
studentCopy4_3.course = "B.Tech";
studentTemp4_3.marks = 95;

console.log("Final Student:", student4_3);

// All three changes are present in the same object because all variables have the same reference.


//----------------------------Question => 4.4----------------------------
let student4_4 = {
    name: "Rahul",
    marks: 80
};

let studentCopy4_4 = student4_4;

studentCopy4_4.marks = 95;

studentCopy4_4 = {
    name: "Adarsh",
    marks: 100
};

console.log("Original Student:", student4_4);
console.log("New Student:", studentCopy4_4);

// The marks changed to 95 in the original object because both variables were pointing towards it.
// After assigning a new object, studentCopy4_4 started pointing towards the new object.
// The original object still has marks 95.


// ====================================================================================================================================
// Section 5: Real Life Example (CodingGita)
// ====================================================================================================================================

//----------------------------Question => 5.1----------------------------
let student5_1 = {
    name: "Adarsh Anand",
    course: "B.Tech",
    marks: 85
};

let display5_1 = student5_1;

display5_1.marks = 95;

console.log("Original Profile:", student5_1);
console.log("Display Profile:", display5_1);

// Both profiles show updated marks because they are pointing towards the same student profile.


//----------------------------Question => 5.2----------------------------
let student5_2 = {
    name: "Rahul",
    course: "BCA",
    marks: 75
};

let codingGita5_2 = student5_2;
let result5_2 = student5_2;

codingGita5_2.course = "B.Tech";
result5_2.marks = 90;

console.log("Final Student Profile:", student5_2);

// Both places can see the latest data because they are using the same student profile object.


//----------------------------Question => 5.3----------------------------
let student5_3 = {
    name: "Aman",
    course: "B.Tech",
    marks: 80
};

let studentCopy5_3 = student5_3;
let studentTemp5_3 = student5_3;

studentCopy5_3.name = "Adarsh";
studentTemp5_3.marks = 95;

console.log("Original Profile:", student5_3);

// Both updates are visible in the original profile because all three variables refer to the same object.


//----------------------------Question => 5.4----------------------------
let student5_4 = {
    name: "Adarsh",
    course: "B.Tech",
    marks: 70
};

let resultDisplay5_4 = student5_4;

resultDisplay5_4.marks = 98;

console.log("Main Student Profile:", student5_4);

// The main profile also shows 98 marks because the result display is using the reference of the same object.


// ====================================================================================================================================
// Section 6: Arrays Behave the Same Way
// ====================================================================================================================================

//----------------------------Question => 6.1----------------------------
let arr6_1 = [10, 20, 30];

let arrCopy6_1 = arr6_1;

arrCopy6_1.push(40);

console.log("Original Array:", arr6_1);
console.log("Copied Array:", arrCopy6_1);

// Both arrays show the new element because both variables are pointing towards the same array.


//----------------------------Question => 6.2----------------------------
let arr6_2 = [10, 20, 30];

let arrCopy6_2 = arr6_2;

arrCopy6_2[0] = 100;

console.log("Original Array:", arr6_2);
console.log("Copied Array:", arrCopy6_2);

// The change is visible in the original array because both variables refer to the same array.


//----------------------------Question => 6.3----------------------------
let arr6_3 = [10, 20, 30];

let arrCopy6_3 = arr6_3;

arrCopy6_3.push(40);
arr6_3.pop();

console.log("Original Array:", arr6_3);
console.log("Copied Array:", arrCopy6_3);

// Only one array exists in memory because both variables point towards the same array.


//----------------------------Question => 6.4----------------------------
let arr6_4 = [10, 20, 30];

let arrCopy6_4 = arr6_4;

arr6_4[0] = 100;
arrCopy6_4.push(40);

console.log("Final Array:", arr6_4);

// All changes are present because both variables are pointing towards the same array.


// ====================================================================================================================================
// Section 7: How to Truly Copy an Object
// ====================================================================================================================================

//----------------------------Question => 7.1----------------------------
let student7_1 = {
    name: "Adarsh",
    marks: 85
};

let studentCopy7_1 = {
    name: student7_1.name,
    marks: student7_1.marks
};

studentCopy7_1.marks = 100;

console.log("Original Student:", student7_1);
console.log("Copied Student:", studentCopy7_1);

// Here we created a new object and copied each property separately.
// So changing the copied object does not affect the original object.


//----------------------------Question => 7.2----------------------------
let student7_2 = {
    name: "Rahul",
    course: "B.Tech",
    marks: 80
};

let studentCopy7_2 = {
    name: student7_2.name,
    course: student7_2.course,
    marks: student7_2.marks
};

studentCopy7_2.name = "Adarsh";
studentCopy7_2.marks = 95;

console.log("Original Student:", student7_2);
console.log("Copied Student:", studentCopy7_2);

// We created a separate object by copying each property.
// So changes in the copied object do not affect the original object.


//----------------------------Question => 7.3----------------------------
let student7_3 = {
    name: "Aman",
    marks: 75
};

// Reference Copy
let studentReference7_3 = student7_3;

studentReference7_3.marks = 85;

console.log("Original After Reference Change:", student7_3);


// Manual Copy
let studentCopy7_3 = {
    name: student7_3.name,
    marks: student7_3.marks
};

studentCopy7_3.marks = 100;

console.log("Original After Manual Copy:", student7_3);
console.log("Manual Copy:", studentCopy7_3);

// Reference copy changes the original object because both variables point towards the same object.
// Manual copy creates a new object, so its changes do not affect the original object.


//----------------------------Question => 7.4----------------------------
function copyStudent7_4(student) {
    let newStudent = {
        name: student.name,
        marks: student.marks
    };

    return newStudent;
}

let student7_4 = {
    name: "Adarsh",
    marks: 80
};

let studentCopy7_4 = copyStudent7_4(student7_4);

studentCopy7_4.name = "Rahul";
studentCopy7_4.marks = 100;

console.log("Original Student:", student7_4);
console.log("Copied Student:", studentCopy7_4);

// The function creates and returns a new object with the same property values.
// So changing the returned object does not affect the original object.


// ====================================================================================================================================
// Section 9: Common Mistakes
// ====================================================================================================================================

//----------------------------Question => 9.1----------------------------

// Common Mistake
let student9_1 = {
    name: "Adarsh",
    marks: 80
};

let studentCopy9_1 = student9_1;

studentCopy9_1.marks = 100;

console.log("Original After Reference Copy:", student9_1);
console.log("Reference Copy:", studentCopy9_1);


// Correct Way
let studentIndependent9_1 = {
    name: student9_1.name,
    marks: student9_1.marks
};

studentIndependent9_1.marks = 95;

console.log("Original Student:", student9_1);
console.log("Independent Copy:", studentIndependent9_1);

// In the common mistake, both variables point towards the same object.
// In the correct way, we create a new object by copying its properties separately.


//----------------------------Question => 9.2----------------------------
let arr9_2 = [10, 20, 30];

let arrCopy9_2 = arr9_2;

arrCopy9_2.push(40);

console.log("Original Array:", arr9_2);
console.log("Reference Copy:", arrCopy9_2);


// Creating an Independent Copy
let arrIndependent9_2 = [];

arrIndependent9_2.push(arr9_2[0]);
arrIndependent9_2.push(arr9_2[1]);
arrIndependent9_2.push(arr9_2[2]);
arrIndependent9_2.push(arr9_2[3]);

arrIndependent9_2.push(50);

console.log("Original Array:", arr9_2);
console.log("Independent Array:", arrIndependent9_2);

// We created a new array and pushed each element separately.
// So changes in one array do not affect the other array.


//----------------------------Question => 9.3----------------------------
let student9_3 = {
    name: "Adarsh",
    marks: 90
};

let studentCopy9_3 = {
    name: "Adarsh",
    marks: 90
};

console.log(student9_3 === studentCopy9_3); // false

// Both objects have the same property values but they are two different objects in memory.
// Therefore, their references are different and the comparison returns false.


//----------------------------Question => 9.4----------------------------
function updateMarks9_4(student) {
    student.marks = 100;
}

let student9_4 = {
    name: "Adarsh",
    marks: 75
};

updateMarks9_4(student9_4);

console.log("Student Outside Function:", student9_4);

// The original object shows the updated marks because the function receives a copy of the object reference.
// Both the original variable and the function parameter refer to the same object.
// Therefore, changing its property inside the function also changes the original object.
