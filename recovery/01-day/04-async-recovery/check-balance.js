function checkBalance(balance){
return new Promise((resolve,reject)=>{
    if (balance>=1000){
        resolve("Payment successfully");
    }
    else {
        reject("Insufficient balance");
    }
});
}
async function makePayment(){
    try {
        const result=await checkBalance(1200);
        console.log(result);

    }
    catch(err){
        console.log(err);
    }
    finally{
        console.log("Transaction completed");
    }
}
makePayment();