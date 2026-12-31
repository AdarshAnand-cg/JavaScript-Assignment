// const myData = () => ({name : "Adarsh Anand", Age : 18})
// console.log(myData())

// function greet(name = "Guest"){
//     console.log(`Hello! ${name}`)
// }
// greet("Adarsh")

// const greeting = (name="Guest") => `Hello ${name}`
// console.log(greeting("X-Men"))

// const sum = (a,b) => a+b
// console.log(sum(10,13))

// const numbers = [10,11,12,13,14,15,16,17,18,19,20]
// output = []
// numbers.forEach(num => {
//     output.push((num**2))
//     console.log(output)
// })

// const students =[
//     {name :"Amar", age : 18 , marks : 98},
//     {name :"Akbar", age : 18 , marks : 57},
// {name :"Anthony", age : 18 , marks : 100}     
// ]
// students.forEach(student => {
//     console.log(student.name,"=>",student.marks)
// })

// // MAP :- Map is used to iterate over each element of an array to perform the action(operation) and returns a new Array
// const nums = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20]
// let newArray = nums.map((num) => num**3)
// console.log(newArray)

// const data = {
//     students : [
//         {name : "Adarsh Anand" , marks : 92},
//         {name : "Priyanshu Raman",marks : 91},
//         {name : "Aayush Thakur",marks : 87},
//         {name : "Ankush Kumar", marks : 86}
//     ]
// }

// let markArray = data.students.map(mark => mark.marks)
// console.log(markArray)

// let filteredData = data.students.filter(element => element.marks >= 90);
// console.log(filteredData)

// // FILTER :- It Returns a New Array Based On Given Condition
// let numbersFilter = [21, 47, 94, 83, 58, 23]
// let odds = numbersFilter.filter(n => n%2 == 1)
// let even = numbersFilter.filter(n2 => n2%2 != 1)
// console.log(even,odds)

const orders = [
    {
        orderId : 1,
        products : [
            {name: "Laptop",price : 50000, quantity :  1},
            {name: "Mouse",price : 500, quantity : 2}
        ]
    },
    {
        orderId : 2,
        products: [
            {name: "Mobile",price : 20000, quantity: 2},
            {name: "Heaadphone",price : 2000,quantity: 1}

        ]
    }
]

// Expected Outcome as 93000
let total =0
for(let i = 0 ; i < orders.length ; i++){
    for(let j = 0 ; j < orders[0].products.length ; j++){
        total += (orders[i].products[j].price)*(orders[i].products[j].quantity)
    }
}
console.log(total)

const sales = [
  { category: "Electronics", amount: 5000 },
  { category: "Fashion", amount: 2000 },
  { category: "Electronics", amount: 3000 },
  { category: "Fashion", amount: 4000 },
  { category: "Food", amount: 1000 },
];

output = {}
for(let i of sales){
    if (i.category in output){
        output[i.category] += i.amount
    }else{
       output[i.category] = i.amount 
    }
}
console.log(output)

// filter()
let cart = {
    products : [
        {name : "Headphone", price : 1200 , rating : 4.3},
        {name : "Mobile", price : 12000 , rating : 4.9},
        {name : "Notebooke", price : 120 , rating : 4.7},
        {name : "Jeans", price : 1500 , rating : 4.8}
    ]
}

let filteredData = cart.products.filter(product => product.price <= 5000 && product.rating >= 4.5)
console.log(filteredData)