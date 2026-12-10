// Without Parameter
const greet = () => {
    console.log("Hello World")
}
greet()

// With Parameter
const hello = (name) => {
    return `My Name is ${name}`
}
console.log(hello("Adarsh Anand"))


// With Multiple Parameters without return statement(Curly Brackets are removed as it is said that arrow function already include return statement if written without any curly braces after )
const hi = (name,age,course) => `My Name is ${name} and I am ${age} years old and I am studying ${course} in Kalol,Gujrat`
console.log(hi("Adarsh Anand",18,"B.Tech"))

let findAverage = (a,b) => `The Sum Of them are ${a+b} and their Average is ${(a+b)/2}`
console.log(findAverage(10,20))

