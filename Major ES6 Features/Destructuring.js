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

// CLASS-03

let user = {
    // name : "Adarsh",
    age : 19
}
const {age,name="User"} = user
console.log(name,age)

// Nested Object Destructuring
const nestedData = {
    Name1 : "Rahul",
    address : {
        city : "Muzaffarpur",
        Area : "Patahi",
        colonyName : "Shree Ram Nagar"
    },
    Age : 18
}

const {Age, Name1, address : { city, Area , colonyName}} = nestedData;
console.log(Age, city)

const profileDestructuring ={
    userName : "Chaitnya",
    authData : {
        isLoggedIn : false,
        isSignedUp : true
    }
}
const {userName, authData : {isLoggedIn,isSignedUp}} = profileDestructuring
console.log(userName ,isLoggedIn, isSignedUp)

function getInfo(){
    console.log(`My Name is ${profileDestructuring.userName}`)
}
getInfo()

