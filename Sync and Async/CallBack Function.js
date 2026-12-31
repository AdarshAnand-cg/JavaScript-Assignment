function processName(name, callback){
    console.log("Hello "+name)
    callback()
}
function hello(){
    console.log("Welcome! To the  JS Class")
}
processName("Shadow",hello)

let arr = [1,2,3,4]
let newArr = arr.map(function(ele){
    return ele**2
})
console.log(newArr)

setTimeout(function(){
    console.log("Time is up")
},4000)

function HOF(cb){
    console.log("HOF Executed")
    setTimeout(() => {
        cb()
    },2000)
}
HOF(() => console.log("Callback executed"))

let array = [ "a","b","C","d" ]
array.forEach(function(char){
    console.log(char.toUpperCase())
})
let count = 1
let ten = setInterval(() => {
    console.log(count)
    count++
    if(count == 11){
        clearInterval(ten)
    }
},1000)

let operate = (a,b,callback) => {console.log(callback(a,b))};let subtraction = (x,y) => x-y;let division = (x,y) => x/y;operate(30,20,subtraction);operate(30,20,division)

// How to create a promise
let promise = new Promise(function(resolve,reject){
    setTimeout(() => {
        let isFoodReady = true;
        if(isFoodReady){
            resolve("Your Food is Ready")
        }else{
            reject("Food Order is Cancelled")
        }
    },5000)
});

promise.then((result) => {
    console.log(result)
}).catch((err) => {
    console.log(err)
}).finally(() => {
    console.log("We are delivering your Food! Thanks For Your Patience")
})


// Create a Promise that resolves with your name after 1 second. (Just write the Promise — you don’t need to use it yet.)

let name = new Promise(function(resolve,reject){
    setTimeout(() => {
        let yourName = true;
        if(yourName){
            resolve("Your Name is successfully Assigned as Adarsh Anand")
        }else{
            reject("Oops! We are having a problem in assigning your name")
        }
    },1000)
})
name.then((output) => {console.log(output)}).catch((err) => {console.log(err)}).finally(() => console.log("Program Ended"))

let markPromise = new Promise((resolve,reject) =>{
    let marks = 18;
    if(marks > 35){
        resolve({message : "Student is Passed!"})
    }else{
        reject({message : "Student Failed ! ! !"})
    }
})
markPromise.then((result) =>console.log(result.message)).catch((err) => console.log(err.message))

let orderedItem = new Promise((resolve,reject) => {let foodStatus = true;foodStatus? resolve("Enjoy Your Meal") : reject("Order cancelled")});orderedItem.then((result) => console.log(result)).catch((err) => console.log(err)).finally(() => console.log("Thanks For Giving Your Valuable time to us"))

