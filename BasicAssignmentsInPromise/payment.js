function payment(Trancation){
    return new Promise((resolve,reject)=>{
       if(Trancation === true){
        resolve(" payment is Succcessfull")
       }else{
        reject("payment is not successfull")
       }
    });
}

payment(false)
.then((successful)=>{
    console.log(successful)
})
.catch((err)=>{
    console.log(err)
})
