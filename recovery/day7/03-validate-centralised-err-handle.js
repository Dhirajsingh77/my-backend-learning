const express=require("express");
const app=express();
app.use(express.json());
const validateproduct=(req,res,next)=>{
    const {name,price}=req.body ?? {};
    console.log(req.body)
    if(typeof name!=="string"||!name.trim()){
        const err = new Error("Invalid name");
err.status = 400;
return next(err);
    }
    if(!Number.isFinite(price) || price<=0){
       const err = new Error("Invalid price");
err.status = 400;
return next(err);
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

app.get("/api/products/:id",(req,res,next)=>{
    const err=new Error ("product not found");
    err.status=404;
    const id=Number(req.params.id);
    const result=products.find(x=>x.id===id);
    if(!result)return next(err);
    res.json(result);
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

app.get("/api/error",()=>{
    throw new Error("something went wrong")
})
app.use((req, res, next) => {
    const err = new Error("Page not found");
    err.status = 404;
    return next(err);
});

app.use((err,req,res,next)=>{
    const status=err.status||500;
    res.status(status).json({

        msg:status>=500 ?   "Internal server error": err.message
    });
})
app.listen(8000,()=>{
    console.log("server is listening on port 8000 ");
});