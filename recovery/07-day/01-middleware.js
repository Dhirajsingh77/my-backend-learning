const express=require("express");
const app=express();

const logger=(req,res,next)=>{
    console.log(req.method,req.url);
    next();
}
const timer=(req,res,next)=>{
    console.log(new Date().toISOString());
    next();
}

app.get("/",(req,res)=>{
    res.send("Home page")
})
app.get("/about",logger,(req,res)=>{
res.send("About page")
})

app.get("/api/info",timer,(req, res) => {
    res.json({ name: "Middleware Practice API" });
});


app.listen(8000,()=>{
    console.log("server is listening on port no 8000");
});