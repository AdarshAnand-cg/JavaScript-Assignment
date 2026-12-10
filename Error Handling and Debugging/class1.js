//============================================================================================================================================
//                                  SYNTAX ERROR
//============================================================================================================================================

// console.log("Hello"     // Missing closing )
// var x = ;               // Missing value
// if (true {              // Missing closing )
// cons a ="Hello"        // cons instead of const
// let a = 57
// if( a > 40):
//     console.log(a)
//       // using : instead of {}
//     console.log(a)
//============================================================================================================================================
//                                  RUNTIME ERROR
//============================================================================================================================================

    //=================================================
    //   ReferenceError
    //=================================================
    // console.log(b);                 // b is not defined
    // sayHello();                     // sayHello is not defined
    // consol.log("Hello")             // consol instead of console


    //=================================================
    //   TypeErrorr
    //=================================================
    // let user = null;
    // console.log(user.name);         // Cannot read property of null

    // let num = 10;
    // num();                          // num is not a function
    // console.log().length              

    //=================================================
    //  RangeError
    //=================================================
    // let num = 1;
    // console.log(num.toFixed(100));  // Too many digits

    // function recurse() {
    //   recurse();                    // Infinite recursion
    // }
    // recurse();                      // Maximum call stack size exceeded

//============================================================================================================================================
//                                  LOGICAL ERROR
//============================================================================================================================================
// let a = 10;
// let b = 20;
// let avg = a + b /2
// console.log(avg)     // Gives 20 (wrong)
// Correct: (a + b) / 2 → 15


// for (let i = 1; i <= marks.length; i++) {  // Starts from 1 → skips first item
//   total += marks[i];
// }
// console.log(total);             // Wrong total

//=================================================
// Reading Error Messages
//=================================================

// Always read the full error message. It tells you:
// Type of error (ReferenceError, TypeError, etc.)
// What went wrong
// Where (file name and line number)

try{
    console.log(hello)
}catch(error){
    console.log("Oops! You Are Making Mistakes")
}