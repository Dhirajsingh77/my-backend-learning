const express=require("express");
const server=express();
const port=Number(process.env.PORT ?? 5000);

server.get("/",(req,res)=>{
    res.send(process.env.APP_NAME);
})

const j={
    "name":process.env.APP_NAME,
    "version": process.env.VERSION,
    "environment": process.env.NODE_ENV
}
server.get("/api/info",(req,res)=>{
 res.json(j);
})

const j2={
    "status": "running",
    "port": port
}
server.get("/api/status",(req,res)=>{
res.json(j2);
})
server.use((req,res)=>{
    res.status(404).json({
        "message": "server is busy"
})});

server.listen(port,()=>{
    console.log(`server is listening on port ${port}`);
});