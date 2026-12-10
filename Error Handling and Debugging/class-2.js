console.log("Start")
try{
    myfunc()
}catch(err){
    console.log("Error Message: ",err.name)
    console.log(err.message)
}
console.log("end")

try{
    a =10
    console.log(b)
}catch{
    console.log("Oops!Something Went Wrong")
}
console.log(a)


try{
    try{
        console.log(studentName.toUpperCase())
    }catch(error){
        console.log(err.name)
    }
}catch(er){
    console.log(er.name)
    console.log(er.message)
    // console.log(er.stack)
}finally{
    console.log("Hello Everybody, I am Atomic")
}


try{
    console.log(x)
    console.log("Inside Try")
}catch{
    console.log('Error Occured')
}finally{
    console.log("Finally,it still runs")
}
try{
    let a = 45;
    let b = 0;
    if(b == 0 || a == 0){
        throw {message:"MeraError"}
    }else{
        console.log(a / b)
    }
}catch(err){
    console.log(err.message)
}