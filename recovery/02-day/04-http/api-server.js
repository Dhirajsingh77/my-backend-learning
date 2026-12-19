const http=require("http");
const server=http.createServer((req,res)=>{
    const students = [
    { id: 1, name: "Rahul", marks: 85 },
    { id: 2, name: "Aman", marks: 92 },
    { id: 3, name: "Rohit", marks: 78 }
];
if(req.url=="/"){
res.writeHead(200,{
    "Content-Type": "text/html"
});
res.end("<h1>Welcome to Student API</h1>");}
else if(req.url=="/about"){
    res.writeHead(200,{
    "Content-Type": "text/plain"
});
res.end("Student management system");
}
else if(req.url=="/api/students"){
    res.writeHead(200,{
    "Content-Type": "application/json"
    
});
res.end(JSON.stringify(students));
}
else if(req.url=="/api/topper"){
    res.writeHead(200,{
    "Content-Type": "application/json"
});
let result=students[0];
for(let i=1;i<students.length;i++){
if(students[i].marks>result.marks)result=students[i];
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