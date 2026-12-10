// Reduce() :- Gives A Single Value by Iterating Over an Array
let arr = [ 10, 14, 18, 29, 67, 98, 102, 39 ]

let total = arr.reduce((acc,curr) => acc + curr , 0) 
console.log(total)

let highest = arr.reduce((acc,curr) => acc > curr ? acc : curr, arr[0])
console.log(highest)