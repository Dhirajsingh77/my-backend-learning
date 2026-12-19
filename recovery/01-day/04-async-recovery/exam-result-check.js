function result_check(marks){
  
mypromise 
    .then((marks)=>
    {console.log("successfull result")})
    .catch((err)=>{
        console.log("failure")
    })
    .finally(()=>{
        console.log("result checked")
    });

};
  const mypromise= new Promise((resolve,reject)=>
    {
        if (marks>=40)resolve("passed");
        else reject("failed");
    }
);
result_check(55)