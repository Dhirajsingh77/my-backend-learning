function checkstock(quantity){
    return new Promise ((reject,resolve)=>{
        if (quantity>0)resolve("Product available");
        else reject("Out of stock");
    });
}
const p=checkstock(-3);
p.then((result)=>{
    console.log(result);
})
.catch((err)=>{
    console.log(err);
})
.finally(()=>{
    console.log("stock checked");
});
