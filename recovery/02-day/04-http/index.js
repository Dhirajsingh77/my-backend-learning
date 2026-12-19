const http=require("http");
const server=http.createServer((req,res)=>{
    if(req.url==="/") res.end("homepage")
    else if(req.url==="/About") res.end("about page")
    else if(req.url==="/product") res.end("product page")
    else console.log("error page")
    
});
server.listen(3000,()=>{
    console.log("server is runnig");
});