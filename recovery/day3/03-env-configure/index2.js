const express=require("express");
const server=express();
const port=Number(process.env.PORT ?? 5000);
server.use(express.json()); 
const products = [
    { id: 1, name: "anish", price: 60000, category: "human" },
    { id: 2, name: "Mouse", price: 500, category: "electronics" },
    { id: 3, name: "Shirt", price: 800, category: "clothing" },
    { id: 4, name: "Shoes", price: 2000, category: "clothing" },
    { id: 5, name: "Keyboard", price: 1500, category: "electronics" }
];
server.post("/api/products",(req,res)=>{
    const {name,price,category}=req.body ?? {};
    if (
    typeof name !== "string" ||
    !name.trim() ||
    typeof category !== "string" ||
    !category.trim() ||
    typeof price !== "number" ||
    !Number.isFinite(price) ||
    price <= 0
) {
    return res.status(400).json({
        message: "Invalid input"
    });
}

    const id=products.length===0?1:Math.max(...products.map(p=>p.id))+1;
        const data={
            id:id,
            name,
            price,
            category
        };
        products.push(data);
        return res.status(201).json(data);

    
    
});


server.get("/api/products", (req, res) => {
    const { category, maxPrice } = req.query;

    let result = products;

    if (category !== undefined) {
        result=result.filter(x=>x.category===category);
    }

    if (maxPrice !== undefined) {
        result=result.filter(p=>p.price<=Number(maxPrice));
    }

    res.json(result);
});

server.get("/api/products/:id",(req,res)=>{
    const id=Number(req.params.id);
    const result=products.find(x=>x.id===id);
    if(result!==undefined)res.json(result);
    else res.status(404).json({
        "message":"not found"
    })
})
server.use((req,res)=>{
    res.status(404).json({
        "message": "server is busy"
})});

server.listen(port,()=>{
    console.log(`server is listening on port ${port}`);
});