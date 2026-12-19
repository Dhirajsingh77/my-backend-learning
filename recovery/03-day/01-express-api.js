const express=require("express");
const app=express();
    const products = [
    { id: 1, name: "Laptop", price: 60000 },
    { id: 2, name: "Mouse", price: 500 },
    { id: 3, name: "Keyboard", price: 1500 },
    { id: 4, name: "Monitor", price: 12000 }
];
app.get("/",(req,res)=>{
    res.type("text/html").send("<h1>HTML heading: Welcome to Product API</h1>");
});

app.get("/about",(req,res)=>{
    res.send("Product management system");
});

app.get("/api/products",(req,res)=>{
res.json(products);
});

app.get("/api/cheap", (req, res) => {
    const cheapProducts = products.filter(x => x.price < 2000);
    res.json(cheapProducts);
});
app.get("/api/expensive",(req,res)=>{
    let result=products[0];
    for(let i =0;i<products.length;i++){
        if(products[i].price>result.price)result=products[i];
    }
    res.json(result);
});
app.use((req,res)=>{
    res.status(404).send("page not found");
})

app.listen(5000,()=>{
    console.log("server is listening");
});