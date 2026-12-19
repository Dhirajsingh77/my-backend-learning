const express=require("express");
const app=express();
app.use(express.json());
const validateproduct=(req,res,next)=>{
    const {name,price}=req.body ?? {};
    console.log(req.body)
    if(typeof name!=="string"||!name.trim()){
        return res.status(400).json({
            msg:"invalid name"
        })
    }
    if(!Number.isFinite(price) || price<=0){
        return res.status(400).json({
            msg:"invalid price"
        })
    }
    next();
}
const products = [
    { id: 1, name: "Notebook", price: 100 },
    { id: 2, name: "Pen", price: 20 }
];

app.get("/api/products",(req,res)=>{
    res.json(products);
})

app.post("/api/products",validateproduct,(req,res)=>{
const product={
    id:products.length+1,
    name:req.body.name,
    price:req.body.price
};
products.push(product);
res.status(201).send(product);
})
app.listen(8000,()=>{
    console.log("server is listening on port 8000 ");
});