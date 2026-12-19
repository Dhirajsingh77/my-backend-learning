
const http=require("http");
const server=http.createServer((req,res)=>{
    const products = [
    { id: 1, name: "Laptop", price: 60000 },
    { id: 2, name: "Mouse", price: 500 },
    { id: 3, name: "Keyboard", price: 1500 },
    { id: 4, name: "Monitor", price: 12000 }
];
if(req.url=="/"){
res.writeHead(200,{
    "Content-Type": "text/html"
});
res.end("<h1>	HTML welcome heading</h1>");}

else if(req.url=="/api/products"){
    res.writeHead(200,{
    "Content-Type": "application/json"
    
});
res.end(JSON.stringify(products));
}
else if(req.url=="/api/cheap"){
    res.writeHead(200,{
    "Content-Type": "application/json"
});
let result=products[0]
for(let i=1;i<products.length;i++){
if(products[i].price<result.price)result=products[i];
}
res.end(JSON.stringify(result));

}
else if(req.url=="/api/expensive"){
    res.writeHead(200,{
    "Content-Type": "application/json"
});
let result=products[0];
for(let i=1;i<products.length;i++){
if(products[i].price>result.price)result=products[i];
}
res.end(JSON.stringify(result));

}
else {
    res.writeHead(404,{
    "Content-Type": "text/plain"

});
res.end("Page not found");
}

});
server.listen(3000,()=>{
    console.log("server is runnig");
});