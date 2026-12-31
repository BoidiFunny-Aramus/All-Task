function  withdrawMoney(balance, amount) {
    return new Promise((resolve,reject)=>{
        if(amount<=balance){
            let reminingBlance = balance-amount;
            resolve(reminingBlance)
        }else
        reject("withdrawl is not completed")
    })
}
withdrawMoney(10000,3000)
.then((reminingBlance)=>{
console.log("the reaingBlanace",reminingBlance);
})
.catch((err)=>{
    console.log(err)
})