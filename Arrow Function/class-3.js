// // // Reduce() :- Gives A Single Value by Iterating Over an Array
// // let arr = [ 10, 14, 18, 29, 67, 98, 102, 39 ]

// // let total = arr.reduce((acc,curr) => acc + curr , 0) 
// // console.log(total)

// // let highest = arr.reduce((acc,curr) => acc > curr ? acc : curr, arr[0])
// // console.log(highest)

// // const data = {
// //     students : [
// //         {name : "Adarsh Anand" , marks : 92},
// //         {name : "Priyanshu Raman",marks : 91},
// //         {name : "Aayush Thakur",marks : 87},
// //         {name : "Ankush Kumar", marks : 86}
// //     ]
// // }

// // let maxMarks = data.students.reduce((acc,curr) => acc > curr.marks ? acc : curr.marks,0)
// // console.log(maxMarks)

// // let totalMarks = data.students.reduce((acc,curr) => acc + curr.marks,0)
// // console.log(totalMarks)

// // let marks = data.students.reduce((acc,curr) => {
// //     acc.push(curr.marks)
// //     return acc
// // },[])
// // console.log(marks)

// // let studentName = "aushmaan"
// // let array = studentName.split("")
// // console.log(array)
// // let count = array.reduce((a,c) =>{a[c] == undefined ? a[c] = 1 : a[c] += 1 
// //     return a},{})
// // console.log(count)

// // let cart = {
// //     products : [
// //     {name : "Iphone", price : 55000 , category : "Electronics"},
// //     {name : "Levis Jeans", price: 5000, category : "Clothes"},
// //     {name : "Samsung TV", price: 55000, category: "Electronics"}
// //     ]
// // }
// // total = cart.products.reduce((acc,curr) => {!acc[curr.category] ? acc[curr.category] = "" : null 
// //     acc[curr.category] = (curr.name +", " + acc[curr.category] )
// //     return acc},{})
// // console.log(total)
// // for(const key in total){console.log(key , "=> ",total[key],join="")}

// // let fruits = ["Apple", "Banana", "Apple", "Grapes", "Banana", "Apple"]

// // A = fruits.reduce((acc, curr) => {acc[curr] == undefined? acc[curr] = 1 : acc[curr] += 1 
// //     return acc
// // },{})
// // console.log(A)

// // // forEach()
// // array = [ 10, 20, 30, 40 ]
// // array.forEach((element,index,array) => {
// //     console.log(element,index,array)
// // })

// // let maping = array.map((ele,index,array) => {return  ele*2+" => "+index});
// // console.log(maping)

// // let filteredData = cart.products.filter((element,index,arr) => {
// //     return index % 2 === 0; 
// // })
// // console.log(filteredData)

// // let i = 0;
// // while(i < 5){
// //     console.log(i)
// //     i++
// // }
// // let j = 2
// // do{
// //     console.log(j)
// //     j++
// // }while(j < 5);

// let n = 20
// let i = 0
// let count = 0
// while (i<n) {
//     if (n % i === 0) {
//         process.stdout.write(i + " ")
//         count += 1
//     };
//     i++
// } 
// if(count === 1){
//     console.log("Prime Number")
// }else{
//     if(count === 0){
//         console.log("Not Prime Number Nor Composite Number")
//     }else{
//         console.log("Composite Number")
//     }
// }

// let table = 1;
// do{
//     console.log(`23 × ${table} = ${23*table}`)
//     table++
// }while(table <= 10)

// for (let i = 1; i <= 5; i++){
//     let row = ""
//     for (let j = 1 ; j <= i; j++){
//         // process.stdout.write("*" + "")
//         row = row + i + " "
//     }
//     console.log(row)
// }
// let obj = {
//     name : "Adarsh",
//     age : 18,
// };
// let obj2 = {}
// console.log(Object.entries(obj))
// console.log(Object.keys(obj))
// console.log(Object.values(obj))

// console.log(Object.assign(obj2,obj))
// console.log(Object.freeze(obj))
// console.log(Object.values(obj2))
// obj2.age = 19
// console.log(obj,obj2)

// let arr2 =["ADARSH","Adarsh","adarsh","aDARSH"]
// for (let i of arr2){
//     console.log(i)
// }

console.log(null <= "")
