// Reduce() :- Gives A Single Value by Iterating Over an Array
let arr = [ 10, 14, 18, 29, 67, 98, 102, 39 ]

let total = arr.reduce((acc,curr) => acc + curr , 0) 
console.log(total)

let highest = arr.reduce((acc,curr) => acc > curr ? acc : curr, arr[0])
console.log(highest)

const data = {
    students : [
        {name : "Adarsh Anand" , marks : 92},
        {name : "Priyanshu Raman",marks : 91},
        {name : "Aayush Thakur",marks : 87},
        {name : "Ankush Kumar", marks : 86}
    ]
}

let maxMarks = data.students.reduce((acc,curr) => acc > curr.marks ? acc : curr.marks,0)
console.log(maxMarks)

let totalMarks = data.students.reduce((acc,curr) => acc + curr.marks,0)
console.log(totalMarks)

let marks = data.students.reduce((acc,curr) => {
    acc.push(curr.marks)
    return acc
},[])
console.log(marks)

let studentName = "aushmaan"
let array = studentName.split("")
console.log(array)
let count = array.reduce((a,c) =>{a[c] == undefined ? a[c] = 1 : a[c] += 1 
    return a},{})
console.log(count)

let cart = {
    products : [
    {name : "Iphone", price : 55000 , category : "Electronics"},
    {name : "Levis Jeans", price: 5000, category : "Clothes"},
    {name : "Samsung TV", price: 55000, category: "Electronics"}
    ]
}
total = cart.products.reduce((acc,curr) => {!acc[curr.category] ? acc[curr.category] = "" : null 
    acc[curr.category] = (curr.name +", " + acc[curr.category] )
    return acc},{})
console.log(total)
for(const key in total){console.log(key , "=> ",total[key],join="")}

let fruits = ["Apple", "Banana", "Apple", "Grapes", "Banana", "Apple"]

A = fruits.reduce((acc, curr) => {acc[curr] == undefined? acc[curr] = 1 : acc[curr] += 1 
    return acc
},{})
console.log(A)