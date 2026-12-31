// //  Feature 1 — Property Shorthand
// let username = "Adarsh1213";
// let password = "1222ed";
// let email = "adarsh.anand.cg@gmail.com"

// // let user ={
// //     username : username,
// //     password : password,
// //     email : email
// // }

// // To shorten in the case of Value is used as the property from above and the object has the same key's name
// let user = {username,password,email}
// console.log(user)

// createStudentObject = (name,age,city) => {return {name,age,city}}
// let s1 = createStudentObject("Adarsh Anand",18,"Muzaffarpur")
// console.log(s1)

// let name = "Adarsh Anand";
// let age = 18
// let address = "Kalol Gandhinagar"

// let student = {name,age,region : address.split(" ")[0],city : address.split(" ")[1]}
// console.log(student)

// // Method Shorthand
// var studentFunc = {
//     greet() {
//         console.log("Hello!");
//     }
// };
// console.log(studentFunc)

// // Computed Property Names

// // Example 1 — Using a variable
// let Age = "Marks";
// let studentComputed = {
//     name : "Adarsh",
//     [Age] : 98,
//      Age : 18,
//     City : "Kalol"
// }
// console.log(studentComputed)

// // Example 2 — Using expressions
// let i = 0;
// let cafe = {["menu " + (i+1)]:"Pasta", ["menu " + (i+2)]:"Pizza", ["menu " + (i+3)]: "Maggi" }
// console.log(cafe)

// // Example 3a — Based on function return
// age = () => "Age"
// student_1 = {name : "Atomic", [age()] : 19, City : "Sun city"}
// console.log(student_1)

// // Example 3a — Based on function return
// let field1 = "Username";
// let field2 = "Age";
// let field3 = "Password";
// const form = {[field1] : "DoctorDoom_Alpha", [field2] : "18", [field3] : "DoctorDoom@7899",}
// console.log(form)


// function getMarks() {
//   const math = 90;
//   const physics = 88;
//   const chemistry = 92;

//   return { math, physics, chemistry };
// }

function sendResponse(status, data) {
  return {
    status,
    data,
    timestamp: Date.now()
  };
}
console.log(sendResponse())