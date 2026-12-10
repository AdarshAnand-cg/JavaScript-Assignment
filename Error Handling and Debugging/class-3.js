try{
    let a = 45;
    let b = 0;
    if(b == 0 || a == 0){
        throw {message:"ZeroDivisionError"}
    }else{
        console.log(a / b)
    }
}catch(err){
    console.log(`The Error Message is ${err.message}`)
}

try{
    try{
        console.log(username)
    }catch{
        console.log(err.message);
        throw err;
    }finally{
        console.log("Cleanup Completed")
    }
}catch(err){
    

}