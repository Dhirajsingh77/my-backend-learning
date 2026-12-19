const express=require("express");
const app=express();
const path = require("path");
app.use(express.static(path.join(__dirname,"public")));

app.get("/about",(req,res)=>{
    res.sendFile(path.join(__dirname,"pages","about.html"));
})
const j={
    "name": "Static Website Server",
    "version": "1.0.0"
}


app.get("/info/api",(req,res)=>{
    res.json(j);
})

app.use((req,res)=>{
    res.status(404).send("erron not found");
})
app.listen(5000,()=>{
    console.log("server was listening on port number 5000");
})