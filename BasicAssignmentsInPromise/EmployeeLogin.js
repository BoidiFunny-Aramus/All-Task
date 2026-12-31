function  loginEmployee(username, password){
    return new Promise((resolve,reject)=>{
        // binary opeartion check the both vaules are true are not when they both true it will execute in the code 
        if(username === "admin" && password===12345){
            resolve("Login Successfull")
        }else{
            reject("Login not successfull")
        }
    })
}
loginEmployee("admin",1234)
.then((login)=>{
 console.log(login)
})
.catch((err)=>{
    console.log(err)
})