const express=require("express");
const app=express();
const bookrouter=require("./routes/book");
const stationeryrouter=require("./routes/stationery");
app.use(express.json());
app.use("/api/books",bookrouter);
app.use("/api/stationery",stationeryrouter);
app.use((req, res, next) => {
    const err = new Error("Page not found");
    err.status = 404;
    return next(err);
});
app.use((err,req,res,next)=>{
    const status=err.status||500;
    res.status(status).json({
        msg:500>=0?err.message:"internal server error"
    })
})

app.listen(8000,()=>{
    console.log("server is listening on port 8000");
})