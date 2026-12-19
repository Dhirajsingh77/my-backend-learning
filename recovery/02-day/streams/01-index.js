const fs=require("fs");
const stream = fs.createReadStream("data.txt",{
    encoding:"utf8",
    highWaterMark:5
});
let count=0;
let total=0;
stream.on("data",(chunk)=>{
    console.log("chunk",chunk);
    count+=1;
    total+=chunk.length;
});
stream.on("end",()=>{
    console.log("file reading completed");
    console.log("Total chunk:",count);
console.log("Total character:",total);
});
stream.on("error",(err)=>{
    console.log(err.message);
});
