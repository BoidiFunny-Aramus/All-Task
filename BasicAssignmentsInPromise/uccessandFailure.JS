function CheckResult(Marks){
    return new Promise((resolve,reject)=>{
        if(Marks>=40){
           resolve("Passed")
        }else{
            reject("Fail")
        }
    })
}

CheckResult(75)
.then((Marks)=>{
    console.log(Marks)
})
.catch((error)=>{
    console.log(error)
})


CheckResult(25)
.then((Marks)=>{
    console.log(Marks)
})
.catch((error)=>{
    console.log(error)
})