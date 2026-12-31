const welcomepromise=new Promise((resolve,reject)=>{
     resolve("Welcome to the javascript traning");
});

welcomepromise.then((result)=>{
    console.log(result)
})