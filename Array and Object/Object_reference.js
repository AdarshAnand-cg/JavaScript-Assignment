function greet(profile){
    profile.name = "Abhijeet"
}

let user = {
    name : "Aman"
}

greet(user)
console.log(user)


var a = 25
var b = {
    a : 30
}
b = a
console.log(b.a)
console.log(a)

let info = {
    name : "Adarsh Anand",
    age : 18,
    status : "B.Tech Student"
}
console.log(info.name)

let str = "Hello"
str[0] = "h"  //Primitive Data Type are Immutable
console.log(str) 

let string = ["H", "e", "l", "l", "o"]
string[0] = "h"  //Non-Primitive Data Type are Muttable Data Type
console.log(string.join(""))

let string1 = "Hello"
let newStr = "h" + str.slice(1);
console.log(newStr)

let pet = "cat"   // Only done to Primitive data type
let PET = pet.toUpperCase();
console.log(PET)


// We CAn Make Array and Object Immutable
// As we know that Array and Object are mutable even if it is declared by the const

let obj = {
    name : "Adarsh",
    age : 18
}
// Object.freeze(obj)

obj.name = "Atomic"
console.log(obj)

let arr = ["hello", "I", "am", "Atomic"]
Object.seal(arr)
arr[1] = "We"
arr[2] = "are"
arr[3] = "Shadow Garden"
console.log(arr)


console.log(Object.hasOwn(obj, "age"))
console.log(obj.hasOwnProperty("age"))
console.log(Object.assign(obj,{first:"Alpha",second: "Beta"}));


// 30 Nov.2026
    // For Object

        // 1st Method to use any object in other without updating the previous object
        const a1 = {
            name : "Ram"
        }
        const b1 = Object.assign({},a1)
        b1.name = 'shyam'

        console.log(a1,b1)
        // 2nd Method to use any object in other without updating the previous object
        const a2 = {
            name : "Aam"
        }
        const b2 = {...a2};
        b2.name = "Daam"
        console.log(a2,b2)

        // 3rd Method to use any object in other without updating the previous object
        const a3 = {
            name :"kaam"
        }
        let b3 = a3
        b3.name = "Jaam"
        b3 = {}
        b3.name = "Naam"
        console.log(a3, b3)
    
    // For Array
        // Using Slice
        var arr1 = [10, 20, 30];
        var arr2 = arr1.slice();
        arr2.push(40);
        console.log(arr1,arr2); 

        // Using Spread Method
        var arr3 = [ "Naam", "Or", "Kaam"]
        var arr4 = [ "Kaam", "Naam", "Khud chalke aayega"]
        arr3.push("Desh ke Nayak")
        console.log(arr3, arr4)
        const arr5 = ["Lavya", "Tarang", "Mayank"]
        const arr6 = []
        for (const e of arr5){
            arr6.push(e)
        }
        arr6[1] = "Rajnish"
        console.log(arr5, arr6)

//  What is JSON?
// JSON stands for JavaScript Object Notation.
// It is a lightweight text format used to store and transfer data between applications.
var person_1 = {
    name : "Adarsh",
    age : 18,
    city: "Muzaffarpur"
};
// Equivalent JSON
// {
//     "name" : "Adarsh Anand",
//     "age" : "18",
//     "city" : "Muzaffarpur",
//     "college" : "Coding Gita",
//     "university" : "Swami Narayaan University"
// }
var jsonstr = JSON.stringify(person_1)
// var obhhhuuhu = JSON.parse(jsonstr)
console.log(jsonstr)
console.log(typeof(jsonstr)) //string

// Now conversion of JSON data in object format in js
let jsondata = `{"name":"Snehal", "marks" : "100"}`
let data_of_student = JSON.parse(jsondata)
console.log(jsondata,data_of_student)


const profile1 = {
    name : "Shyam",
    age : 23,
    address : {
        city : {
            town : "Pune"
        },
        pinCode : 345634
    }
}
//Shallow Copy
console.log(`---------------------------------------------------------------------`)
const profile2 = {...profile1};
profile2.name = "Tarak Mehta"
profile2.address.city.town = "Banglore"
console.log(profile1,profile2)
console.log(`---------------------------------------------------------------------`)
//Deep Copy
console.log(`---------------------------------------------------------------------`)
var profile2_2 = JSON.parse(JSON.stringify(profile1))
profile2_2.address.city.town = "Pune"
profile2_2.address.pinCode = 234567
console.log(profile1, profile2_2)
console.log(`---------------------------------------------------------------------`)

var original = {
    name: "Priya",
    address: { city: "Surat" }
};

// Shallow Copy
console.log(`=================Shallow Copy==========================`)
var shallow = Object.assign({}, original);
shallow.address.city = "Ahmedabad";
console.log(original.address.city);   // Ahmedabad

// Deep Copy
console.log(`=================Deep Copy==========================`)
var deep = JSON.parse(JSON.stringify(original));
deep.address.city = "Rajkot";
console.log(original.address.city);   // Ahmedabad


/////////////////////////////////////////////////////////////\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\
const profile = {
    address : {
        city : "Ahmedabad",
        "pin code" : 234567
    },
    authicationDetails : {
        registeredAt : "2nd Aug 2026",
        loggedIn : "15th Aug 2026"
        }
    }
    console.log(`---------------------------------------------------------------------`)
    for (let key in profile.authicationDetails){
        console.log(`${key} :- ${profile.authicationDetails[key]}` )
    }
    console.log(`---------------------------------------------------------------------`)
    for (let key in profile.address){
        console.log(`${key} :- ${profile.address[key]}` )
    }
    console.log(`---------------------------------------------------------------------`)
var students = [
    { name: "Meera", marks: 88 },
    { name: "Kabir", marks: 76 },
    { name: "Ananya", marks: 97 }
];
// console.log(students[0]);         // first object
// console.log(students[1]["name"]);    // Kabir
// students.splice(1,1)
// console.log(students)

for (let i = 0; i < students.length; i++){
    console.log(students[i].name+": "+students[i].marks)
    if(students[i].name == "Ananya"){
        console.log(students[i].name  + " ->" + "Found The student." + "\n"+" And her Marks is "+ students[i]["marks"] )
    }else{
        console.log(students[i])
    }
}

students.push({name: "Heer", marks: 98}) 
students.push({name: "Rohan", marks: 100})
for (let i = 0; i<  students.length; i++){
    if (students[i].marks >= 95){
        console.log(`The Toppers Are ${students[i].name} => ${students[i].marks}`)
    }   
}
students.sort(function(a,b){
    return b.marks - a.marks
})
console.log(students)
let method2 = [...students].sort(function(a,b){
    return b.name - a.name
})
console.log(method2)


let student1 = {
    name:"Ichika Amasawa",
    status : "White Room Student",
    generation : "5th generation",
    address : {
        city : "Tokyo",
        country : "Japan"
    }
}

let student2 = {...student1}
student2.name = "Kiyotaka Ayanokoji"
student2.generation = "4th generation"
student2.address.city = "Kyoto"  // Here Even After Changing in 2nd student address/cityy ,then it also make changes in 1st student's Address's city because of shallow copy. in shallow copy ,inn nested object case , it only copies reference , but for parent object it copies all details and if changes is done then it only affect the change in the second 
console.log(student1,student2)
