const express=require("express");
const app=express();
const bookrouter=require("./Routes/books");
app.use(express.json())
app.use("/api/books",bookrouter);
app.use((req,res,next)=>{
    const err=new Error("Page not found")
    err.status=404
    return next(err);
})

app.use((err,req ,res,next)=>{
    const status=err.status||500;
    res.status(status).json({
        msg:status<=500?err.message:"internal server error"
    })
})

app.listen("8000",()=>{
    console.log("server is listening on port no. 8000");
})