 const OnlineShoppingOrder=new Promise((resolve, reject) => {
    console.log("order placed")
    setTimeout(()=>{
        
        resolve("order confirm successfully")
    },2000)
 })
OnlineShoppingOrder
.then((orderplaced)=>{
    console.log(orderplaced)
})
.catch((err)=>{
 console.log(err)
})

