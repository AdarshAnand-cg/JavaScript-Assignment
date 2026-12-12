// ====================================================================================================================================
// Section 1: What is an Error?
// ====================================================================================================================================

//-------------------------------Question-1.1----------------------------------
// console.log("Start");
// console.log(studentName);
// console.log("End");

// Output
// Start
// ReferenceError: studentName is not defined
// "End" will not be printed because the program stops at the error.


//-------------------------------Question-1.2----------------------------------
// Q.> What is an error in JavaScript? Why is it important for every programmer to learn how to find and fix errors?

// Ans:- An Error is a Problem in a Program Which Stops The Program From Working Properly.
//       It is Important For Every Programmer To Find And Fix Errors Because It Helps
//       To Make The Program Correct, Reliable And Easy To Understand.
//       Debugging Also Helps Us To Improve Our Programming Skills.


//-------------------------------Question-1.3----------------------------------
console.log("Application started");
console.log(score);
console.log("Application ended");

// Output
// Application started
// ReferenceError: score is not defined
// Application ended will not be printed.


//-------------------------------Question-1.4----------------------------------
// Wrong Version

// const myName = "Adarsh";
// console.log(myname);

// Error
// ReferenceError: myname is not defined

// Correct Version

const myName1_4 = "Adarsh";
console.log(myName1_4);

// Output
// Adarsh


//-------------------------------Question-1.5----------------------------------
// Wrong Version

// displayResult();

// Error
// ReferenceError: displayResult is not defined

// Correct Version

const displayResult1_5 = () => {
    console.log("Result Displayed Successfully");
};

displayResult1_5();

// Output
// Result Displayed Successfully


// ====================================================================================================================================
// Section 2: Types of Errors
// ====================================================================================================================================

//-------------------------------Question-2.1----------------------------------
let a2_1 = 10;
let b2_1 = 20;
let average2_1 = a2_1 + b2_1 / 2;

console.log(average2_1);

// Output
// 20

// Explanation
// Division is performed before addition.
// 10 + (20 / 2) = 20


//-------------------------------Question-2.2----------------------------------
// Q.> Explain the difference between Syntax Error, Runtime Error, and Logical Error with one example of each.

// Ans:- 1. Syntax Error:- It Occurs When We Write Incorrect Javascript Syntax.
//       Example:- console.log("Hello"

//       2. Runtime Error:- It Occurs While The Program Is Running.
//       Example:- console.log(studentName);

//       3. Logical Error:- It Occurs When The Program Runs Without An Error
//       But Produces An Incorrect Result.
//       Example:-

//       let num = 10;
//       let result = num * 2 + 5;
//       console.log(result);

//       If We Wanted To Add 5 Before Multiplication, The Correct Formula
//       Should Be (num + 5) * 2.


//-------------------------------Question-2.3----------------------------------
// A. Syntax Error

// console.log("Hello"

// Error
// SyntaxError: missing ) after argument list


// B. Reference Error

// console.log(studentName2_3);

// Error
// ReferenceError: studentName2_3 is not defined


//-------------------------------Question-2.4----------------------------------
// A. TypeError Using null

// let student2_4 = null;
// student2_4.toString();

// Error
// TypeError: Cannot read properties of null (reading 'toString')


// B. RangeError Using toFixed()

// let price2_4 = 10.25;
// console.log(price2_4.toFixed(200));

// Error
// RangeError: toFixed() digits argument must be between 0 and 100


//-------------------------------Question-2.5----------------------------------
// Wrong Version

// const numbers2_5 = [10, 20, 30, 40];

// for (let i = 1; i < numbers2_5.length; i++) {
//     console.log(numbers2_5[i]);
// }

// Output
// 20
// 30
// 40


// Correct Version

const numbers2_5 = [10, 20, 30, 40];

for (let i = 0; i < numbers2_5.length; i++) {
    console.log(numbers2_5[i]);
}

// Output
// 10
// 20
// 30
// 40


// ====================================================================================================================================
// Section 3: Reading Error Messages
// ====================================================================================================================================

//-------------------------------Question-3.1----------------------------------
// Error Message:
// Uncaught ReferenceError: discount is not defined
//     at script.js:9

// Error Type:- ReferenceError
// Problem:- The Variable discount Is Not Declared.
// Line Number:- 9


//-------------------------------Question-3.2----------------------------------
// Q.> Why should we always read the full error message carefully? What three important pieces of information does it give us?

// Ans:- We Should Always Read The Full Error Message Carefully Because It Helps
//       Us To Find And Fix The Problem Easily.

//       Three Important Pieces Of Information Are:-

//       1. Error Type:- It Tells Us Which Type Of Error Has Occurred.
//       2. Error Description:- It Explains What Problem Has Occurred.
//       3. Location:- It Tells Us The File Name And Line Number Where The Error Occurred.


//-------------------------------Question-3.3----------------------------------
// const studentName3_3 = "Adarsh";
// console.log(studentAge3_3);

// Error Message (typical Node.js output):
// ReferenceError: studentAge3_3 is not defined

// Error Type:- ReferenceError
// Description:- studentAge3_3 Is Not Defined.
// Location:- The Line Containing console.log(studentAge3_3).


//-------------------------------Question-3.4----------------------------------
try {
    let student3_4 = null;
    console.log(student3_4.name);
} catch (error) {
    console.log(error);
}

// Output (typical Node.js):
// TypeError: Cannot read properties of null (reading 'name')

// Explanation
// TypeError:- The Type Of Error.
// Cannot read properties of null:- We Cannot Access A Property Of null.
// reading 'name':- The Property We Tried To Access Is name.


//-------------------------------Question-3.5----------------------------------
// Wrong Version

// const marks3_5 = 90;
// console.log(totalMarks3_5);

// Error
// ReferenceError: totalMarks3_5 is not defined


// Correct Version

const marks3_5 = 90;
console.log(marks3_5);

// Output
// 90


// ====================================================================================================================================
// Section 4: try...catch (Basic)
// ====================================================================================================================================

//-------------------------------Question-4.1----------------------------------
try {
    console.log(studentName4_1);
    console.log("This line will not run");
} catch (error) {
    console.log("Something went wrong");
}

console.log("Program continues");

// Output
// Something went wrong
// Program continues


//-------------------------------Question-4.2----------------------------------
// Q.> What is the purpose of try...catch? What happens to the remaining code inside the try block when an error occurs?

// Ans:- try...catch Is Used To Handle Errors In Javascript Without Stopping
//       The Entire Program Unexpectedly.

//       try:- Contains The Code Which May Produce An Error.
//       catch:- Handles The Error If It Occurs.

//       When An Error Occurs Inside The try Block, The Remaining Code Inside
//       The try Block Is Skipped And The catch Block Is Executed.


//-------------------------------Question-4.3----------------------------------
try {
    console.log(username4_3);
} catch (error) {
    console.log("Username is not defined");
}

// Output
// Username is not defined


//-------------------------------Question-4.4----------------------------------
try {
    let student4_4 = null;
    student4_4.toString();
} catch (error) {
    console.log(error.message);
}

// Output
// Cannot read properties of null (reading 'toString')


//-------------------------------Question-4.5----------------------------------
try {
    let number4_5 = parseInt("Hello");

    if (isNaN(number4_5)) {
        throw new Error("Please enter a valid number");
    }

    console.log(number4_5);

} catch (error) {
    console.log(error.message);
}

console.log("Program continues");

// Output
// Please enter a valid number
// Program continues


// ====================================================================================================================================
// Section 5: try...catch...finally
// ====================================================================================================================================

//-------------------------------Question-5.1----------------------------------
function test5_1() {
    try {
        return "From try";
    } finally {
        console.log("Finally runs");
    }
}

console.log(test5_1());

// Output
// Finally runs
// From try


//-------------------------------Question-5.2----------------------------------
// Q.> Why do we use the finally block? Explain what happens when a return statement is used inside try or when an error is re-thrown in catch.

// Ans:- finally Block Is Used To Execute Code Whether An Error Occurs Or Not.

//       If A return Statement Is Used Inside try, The finally Block Executes
//       Before The Function Actually Returns Its Value.

//       If An Error Is Re-thrown In catch, The finally Block Still Executes
//       Before The Error Is Passed To The Outer Code.


//-------------------------------Question-5.3----------------------------------
const test5_3 = () => {
    try {
        return "Task completed";
    } finally {
        console.log("Cleanup done");
    }
};

console.log(test5_3());

// Output
// Cleanup done
// Task completed


//-------------------------------Question-5.4----------------------------------
try {
    try {
        throw new Error("Something went wrong");
    } catch (error) {
        console.log("Error caught");
        throw error;
    } finally {
        console.log("Finally block executed");
    }
} catch (error) {
    console.log("Outer catch:", error.message);
}

// Output
// Error caught
// Finally block executed
// Outer catch: Something went wrong


//-------------------------------Question-5.5----------------------------------
try {
    console.log("Task started");

    throw new Error("Task failed");

} catch (error) {
    console.log(error.message);

} finally {
    console.log("Task finished");
}

// Output
// Task started
// Task failed
// Task finished


// ====================================================================================================================================
// Section 6: throw – Creating Your Own Errors
// ====================================================================================================================================

//-------------------------------Question-6.1----------------------------------
try {
    throw "Invalid input";
} catch (error) {
    console.log("Caught:", error);
}

// Output
// Caught: Invalid input


//-------------------------------Question-6.2----------------------------------
// Q.> What is the purpose of the throw keyword? When should a programmer create and throw their own errors?

// Ans:- The throw Keyword Is Used To Create And Generate Our Own Errors
//       When A Particular Condition Is Not Satisfied.

//       A Programmer Should Throw Their Own Errors When The Input Is Invalid,
//       When A Number Is Out Of Range Or When Any Required Condition Is Not Met.


//-------------------------------Question-6.3----------------------------------
try {
    let marks6_3 = parseInt("ABC");

    if (isNaN(marks6_3)) {
        throw new Error("Invalid marks");
    }

    console.log(marks6_3);

} catch (error) {
    console.log(error.message);
}

// Output
// Invalid marks


//-------------------------------Question-6.4----------------------------------
const divide6_4 = (a, b) => {
    if (b === 0) {
        throw new Error("Cannot divide by zero");
    }

    return a / b;
};

try {
    console.log(divide6_4(10, 0));
} catch (error) {
    console.log(error.message);
}

// Output
// Cannot divide by zero


//-------------------------------Question-6.5----------------------------------
const checkAge6_5 = (age) => {
    if (age < 0) {
        throw new Error("Age cannot be negative");
    }

    if (age > 120) {
        throw new Error("Age cannot be greater than 120");
    }

    return "Valid Age";
};

try {
    console.log(checkAge6_5(-5));
} catch (error) {
    console.log(error.message);
}

try {
    console.log(checkAge6_5(150));
} catch (error) {
    console.log(error.message);
}

// Output
// Age cannot be negative
// Age cannot be greater than 120


// ====================================================================================================================================
// Section 7: The Error Object
// ====================================================================================================================================

//-------------------------------Question-7.1----------------------------------
try {
    console.log(x);
} catch (e) {
    console.log(e.name);
    console.log(e.message);
}

// Output
// ReferenceError
// x is not defined


//-------------------------------Question-7.2----------------------------------
// Q.> What information does the Error object give us? Name its main properties and explain what each property tells us.

// Ans:- The Error Object Provides Information About An Error Which Occurs
//       During The Execution Of A Javascript Program.

//       Main Properties:-

//       1. name:- It Tells The Type Or Name Of The Error.
//       2. message:- It Gives A Description Of The Error.
//       3. stack:- It Provides Details About Where The Error Occurred
//          And The Function Calls That Led To It.


//-------------------------------Question-7.3----------------------------------
try {
    console.log(student7_3);
} catch (error) {
    console.log("Error Name:", error.name);
    console.log("Error Message:", error.message);
}

// Output
// Error Name: ReferenceError
// Error Message: student7_3 is not defined


//-------------------------------Question-7.4----------------------------------
try {
    let price7_4 = 100.50;
    console.log(price7_4.toFixed(200));
} catch (error) {
    console.log("Error Name:", error.name);
    console.log("Error Message:", error.message);
}

// Output
// Error Name: RangeError
// Error Message: toFixed() digits argument must be between 0 and 100


//-------------------------------Question-7.5----------------------------------
// A. ReferenceError

try {
    console.log(student7_5);
} catch (error) {
    console.log("Error Name:", error.name);
    console.log("Error Message:", error.message);
}

// Output
// Error Name: ReferenceError
// Error Message: student7_5 is not defined


// B. TypeError

try {
    let student7_5 = null;
    console.log(student7_5.name);
} catch (error) {
    console.log("Error Name:", error.name);
    console.log("Error Message:", error.message);
}

// Output
// Error Name: TypeError
// Error Message: Cannot read properties of null (reading 'name')


// ====================================================================================================================================
// Section 8: Debugging Techniques
// ====================================================================================================================================

//-------------------------------Question-8.1----------------------------------
console.log("Total calculated");
console.warn("Value is missing");
console.error("Calculation failed");

// Output
// Total calculated
// Warning: Value is missing
// Error: Calculation failed


//-------------------------------Question-8.2----------------------------------
// Q.> What is the difference between console.log(), console.warn(), and console.error()?
//     When should each one be used? Also explain the use of the debugger statement.

// Ans:- 1. console.log():- It Is Used To Print Normal Information And Results
//          In The Console.

//       2. console.warn():- It Is Used To Display Warning Messages When
//          Something Needs Attention.

//       3. console.error():- It Is Used To Display Serious Error Messages
//          When Something Goes Wrong.

//       4. debugger:- It Is Used To Pause The Execution Of A Program
//          So That We Can Inspect Variables And Find Errors.


//-------------------------------Question-8.3----------------------------------
let num1_8_3 = 45;
let num2_8_3 = 55;
let num3_8_3 = 65;

console.log("First Number:", num1_8_3);
console.log("Second Number:", num2_8_3);

let total8_3 = num1_8_3 + num2_8_3;
console.log("Total after adding first two numbers:", total8_3);

total8_3 = total8_3 + num