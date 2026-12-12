let name = "Commander Erwin"
let greeting = `Sinjo Sasageyo! ${name}`
console.log(greeting)

let n1 = 90 ,n2 = 98, n3 = 79
let studentName = "Akhil Gupta"
console.log(`The student ${studentName} is securing a total score of ${n1 + n2 + n3} with an average of ${((n1 + n2 + n3)/3).toFixed(2)}`)

console.log(`I am Atomic\n\tWe Are Shadow Garden\n\t\tThose Who Lurk In Shadow\n\t\tAnd Hunt in Shadow`)

console.log("Who's running.\nWhere runnimg.\nWhy RUNNING! \n\t\t I am Reverse Atomic")

// CLASS_02

let speed= 140;
let limit= 120;
let result = speed < limit;
if (!result){
    console.log('Vehicle is Overspeeding')
}else{
    console.log("Vehicle is Under Limit of Speeding")
}

console.log(`Result :- ${!result ? "Vehicle is Overspeeding" : "Vehicle is Under Limit of Speeding"}`)

let student = {
    name : " Adarsh Anand",
    age : 19
}
console.log(`Name : ${student.name}\nAge : ${student.age}`)

// DESTRUCTURING

// IntroDuction To Destructuring
let data = ["Redmi Note 13 Pro", "Obsidian Red", 24999]
let [productName, color, price] = data
console.log(productName," => ",color," and The Price is ₹",price)

// Skip Values During Destructuring
let students = ["AMAR", "Mayank", "Rahul", "Rohit", "Ohm"]
let [s1,s2,s3,s4] = students.join("")
console.log(s2,s1,s4,s3)

let prices = [100 , 150, 139]
const [p1 = 0 , p2 = 0, p3 = 0 , p4 = 0 ] = prices
console.log(p1,p2,p3,p4)

let users = [ "a", "c", "h", "t", "r", "s", "d", "f", "h", "w" ]
let[as, sd,df, ...others]  = users
console.log(others)

// Object Destructuring
let profile = {
    username : "JR⭐Itachi",
    userid : 1261955013
}
let {username,userid} = profile
console.log(profile)

let {username : Name , userid : ID} = profile
console.log(Name)

// ============================================================================================
// Question
// ============================================================================================
// Expected Outcome
// {
//     IT : {
//         totalSalary : 215000,
//         averageSalary : 71666.67,
//         highestPaid : "Simran"
//     }
// }
const employees =[
    {id : 1, name : "Rahul", department : "IT", salary : 50000},
    {id : 2, name : "Amit", department : "HR", salary : 35000},
    {id : 3, name : "Priya", department : "IT", salary : 75000},
    {id : 4, name : "Neha", department : "HR", salary : 45000},
    {id : 5, name : "Raj", department : "Sales", salary : 60000},
    {id : 6, name : "Simran", department : "IT", salary : 90000},
    {id : 7, name : "Karan", department : "Sales", salary : 40000}
]


// const outcome = {}

// for (const employee of employees) {
//     const department = employee.department
//     if (!outcome[department]) {
//         outcome[department] = {
//             totalSalary: 0,
//             count: 0,
//             highestPaid: employee
//         }
//     }

//     const stats = outcome[department]
//     stats.totalSalary += employee.salary
//     stats.count += 1
//     if (employee.salary > stats.highestPaid.salary) {
//         stats.highestPaid = employee
//     }
// }

// const allCategory = {}
// for (const [department, stats] of Object.entries(outcome) ){
//     allCategory[department] = {
//         totalSalary: stats.totalSalary,
//         averageSalary: ((stats.totalSalary / stats.count).toFixed(2)),
//         highestPaid: stats.highestPaid.name
//     }
// }

// console.log(allCategory)

let newdict={}

employees.forEach((all=>{    
    total=0
    let most=-Infinity
    if (all.department  in newdict){
        newdict[all.department].totalsalary+=all.salary
        if (all.salary>most){
            newdict[all.department].highest=all.name
            most=all.salary
        }
    }else{
        newdict[all.department]={
            totalsalary:all.salary,
            avgsalary:0,
            highest:all.name
        }
    }
}))
console.log(newdict)
