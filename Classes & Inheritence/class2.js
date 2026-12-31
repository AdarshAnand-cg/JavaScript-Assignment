// class Person{
//     introduce(){
//         console.log('Hi, I am a Person')
//     }
// }
// class Student extends Person{
//     introduce(){
//         console.log("Hi, I am A student.")
//     }
// }
// let s1 = new Student()
// s1.introduce()

// class Animal{
//     makeSound(){
//         console.log("Animal's Sound")
//     }
// }

// class Dog extends Animal{
//     makeSound(){
//         console.log("Dog Barks across the street")
//     }
// }
// class Cat extends Animal{
//     makeSound(){
//         console.log("Cat is Meowing behind my house")
//     }
// }
// let Sound1 = new Dog
// Sound1.makeSound()

// let Sound2 = new Cat
// Sound2.makeSound()

// class Payment{
//     processMoney(){
//         console.log("Pay Here Using Cash/Card/UPI")
//     }
// }
// console.log("Payment is on the Way....")
// class UPI extends Payment{
    
//     processMoney(){
//         console.log("Payment is Done by UPI")
//     }
// }
// class Card extends Payment{
    
//     processMoney(){
//         console.log("Payment is Done by Card")
//     }
// }
// class Cash extends Payment{
    
//     processMoney(){
//         console.log("Payment is Done by Cash")
//     }
// }
// class PERSON{
//     info(){
//         console.log("I am A Person")
//     }
// }

// class Employee extends PERSON{
//     details(){
//         console.log("I am An Employee")
//     }
// }

// class Manager extends Employee{
//     intro(){
//         console.log("I am An Manager")
//     }
// }

// class Admin  extends Employee{
//     Legacy(){
//         console.log("I am The Admin of The Company")
//     }
// }

// let person1 = new Admin
// person1.details()

class people{
    constructor(name,age){
        this.name = name;
        this.age  = age
    }
    detail(){
        console.log(`My Name is ${this.name}\nI am ${this.age} years old`)
    }
}
class Employees extends people{
    constructor(name, age, employee_id, salary){
        super(name,age)
        this.employee_id = employee_id;
        this.salary = salary
    }
    detail2(){
        console.log(`My Employee ID is ${this.employee_id}.\nMy Salary is${this.salary}`)
    }
}
class Manager extends Employees{
    constructor(name, age, employee_id, salary,teamSize){
        super(name, age, employee_id, salary,teamSize)
        this.teamSize = teamSize
    }
    detail3(){
        console.log(`I am ${this.name}'s and his team's Manager.\nCurrently My Team Size is About ${this.teamSize} people`)
    }
}

let managerDetail = new Manager("Adarsh", 19, "E112343", 15000, 10);
managerDetail.detail();
managerDetail.detail2();
managerDetail.detail3();

class helloWorld{
    constructor(name,age,course){
        this.name = name
        this.age = age
        this.course = course 
    }
    method(){
        console.log(`My Name is ${this.name} and I am ${this.age} years old`)
    }
}
let classes = new helloWorld("Adarsh",18,"B.Tech")
classes.method()