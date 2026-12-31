const promise1=new Promise((resolve, reject) => {
    resolve("User Details Loaded")
})
const promise2=new Promise((resolve, reject) => {
    resolve("Orders Loaded")
})
const promise3=new Promise((resolve, reject) => {
    resolve("Payment Details Loaded")
})

Promise.all([promise1,promise2,promise3])
.then((result)=>{
    console.log(result)
})
.catch((err)=>{
    console.log(err)
})