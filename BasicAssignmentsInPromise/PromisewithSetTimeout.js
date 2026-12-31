const Dataload=new Promise((resolve,reject)=>{
setTimeout(()=>{
    resolve("welcome to my page")
},3000);
});

console.log("Fetching the data");

Dataload
.then((result)=>{
    console.log(result)
});