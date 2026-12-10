// const a = { name: "Adarsh", age: 18 };
// let b = {};
// b.name = "Shadow";
// b = a
// console.log(a); 
// console.log(b); 

// var x = 50;
// var y = 120;
// y = x
// y = 100;
// console.log(x)
// console.log(y)
// // The object acts as refernce data type because it is non-primitive data type but here x and y store primitive data type. 

// //Q.> Create an object with your own name and age. Then create another variable and assign the first object to it. Do both variables point to the same object in memory?
//     object1_1 = {
//         name : "Adarsh Anand",
//         age : 18
//     }
//     variable1_2 = object1_1
//     console.log(variable1_2)
//     console.log(object1_1)
//     console.log(object1_1 == variable1_2) //true
// //Ans:- Here, both the variable and object point to the same object in the memory

//Q.>Why do we say that objects are stored by reference and not by value?
    object2_1 = {
            name : "Adarsh Anand",
            age : 18
        }
    object2_2 = {
        name : "Eren Yaeger",
            age : 18

    }
    object2_1 = object2_2
    console.log(object2_1)
    console.log(object2_2)
    console.log(object2_1 == object2_2)  //false
// //Ans:-Here,both object has whether same properties, but objects stores reference not the values.so, their address are always different.

// // TOPIC. Changes Through Any Reference Affect the Same Object
// var student1 = { name: "Adarsh", age: 17 };
// var student2 = student1;
// student2.name = "Adarsh Anand";
// student2.age = 18
// console.log(student1);  
// console.log(student2);  

// let subject = [ "JavaScript", "Python", "Cpp", "C" ]
// let techStack = subject
// techStack[4] = "Java"
// subject.push("Golang")
// console.log(subject)
// console.log(techStack)

// // TOPIC. How to Truly Copy an Object
// var data = {}
// data.Character_name = object2_2.name;
// data.Age = student1.age;
// data.favourite_subject = techStack[4]
// console.log(data)


// let data2 = {...object1_1}
// console.log(data2)

// TOPIC.

