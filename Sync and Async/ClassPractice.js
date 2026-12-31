// // // console.log("Start")
// // let start = Date.now()
// // while(Date.now()-start<100){
// //     console.log("Loading...........")
// // }
// // console.log("End")
// // console.log("Hello Everyone")

// // // Asynchronous using setTimeout
// // console.log("Program Started")
// // setTimeout(function(){
// //     console.log("Program Ended")
    
// // },5000)
// // console.log("Processing.....")

// // Class-2
// // console.log("Program Started")
// // while(Date.now()-start<3000){
// //     console.log("Task Completed")
// // }
// // console.log("Program Ended")

// // console.log("Program Started")
// // setTimeout(function(){
// //     console.log("Task Completed")
// // },3000)
// // console.log("Program Ended")

// // // Why Synchronous Progamming
// // // To simulate fetching student details 

// // setTimeout(function(){
// //     console.log("Student Details Received")
// // },2000)
// // console.log("Loading students details.........____________________________")

// setInterval => Built - in function that execute a callback function after sometimes.

let count = 50;
let timer = setInterval(()=>{
    console.log(count);
    count--
    if(count == 0){
        clearInterval(timer)
    }
},800)

// // let count = 1;
// // let timer = setInterval(()=>{
// //     console.log(count);
// //     count++
// //     if(count == 11){
// //         clearInterval(timer)
// //     }
// // },878)

// // let promise = new Promise((res,rej) => {
// //     let status = true;
// //     setTimeout(()=>{
// //         if(status){
// //             res("Data fetched successfully!")
// //         }else{
// //             rej("Server Problem")
// //         }
// //     },3000)
// // })

// // async function handlePromise() {
    
// // }

// function greet(callback){
//     console.log("Hi! Good Morning")
//     callback()
// }
// function afterGreet(){
//     console.log("Bye")
// }

// greet(afterGreet)

// // function a(c,d,hello){
// //     hello(c,d)
// // }
// // a(12,15,function(){
// //     console.log(c+d)
// // })

// function processName(name,fallbackName){
//     console.log("Hello",name )
//     fallbackName()
// }
// processName("Adarsh",function(){
//     console.log("Konichiwaa")
// })

let marks = [98, 91, 79, 25, 67, 26, 34, 78, 23, 35]
let passCount = 0
let failCount = 0
let total = 0
let PassTotal = 0
let FailTotal = 0
marks.forEach((mark) =>{
    total += mark
    if(mark >= 35){
        PassTotal += mark
        passCount += 1
    }else{
        FailTotal += mark
        failCount += 1
    }
})
console.log(`Total Marks : ${total}\nAverage Marks : ${total/(marks.length)}\nThe Number Of Passed Students Are ${passCount}\n\tThe Average of Passed Student : ${(PassTotal/passCount).toFixed(2)}\nThe Number Of Failed Students Are ${failCount}\n\tThe Average of Failed Student : ${FailTotal/failCount}`)

let electricityBill = 550
// console.log(`The Total Bill is ₹${(100*4) + (100*6) + ((550-200)*8) + 50}`)

if(electricityBill<=100){
    console.log("The Total Bill is ₹",electricityBill*4 + 50)
}else if("The Total Bill is ₹",electricityBill<=200){
    console.log(100*4+(electricityBill-100)*6 + 50)
}else if(electricityBill>200){
    console.log("The Total Bill is ₹",100*4 + 100*6 + (electricityBill-200)*8 + 50)
}else{
    console.log("Bill Can't be Negative")
}

let countFizz = 0
let countBuzz = 0
let countFizzBuzz = 0
for(let i = 0 ; i <= 100 ; i++){
    if (i % 3 == 0){
        countFizz += 1
    }
     if(i % 5 == 0){
        countBuzz += 1
    }
    if( i % 3 == 0 && i % 5 == 0){
        countFizzBuzz += 1
    }
}
// console.log(`The Count of fizz is ${countFizz}\nThe Count of buzz is ${countBuzz}\nThe Count of Fizzbuzz is ${countFizzBuzz}`)
console.log(null<0);
console.log("abc"*5)
console.log([] == [])