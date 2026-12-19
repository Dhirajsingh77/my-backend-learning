const fs=require("fs");
const readable=fs.createReadStream("data.txt");
const writable=fs.createWriteStream("output.txt");
readable.pipe(writable);
writable.on("finish",()=>{
    console.log("Files copied successfully");
});
writable.on("error",(err)=>{
    console.log(err.message);
});
readable.on("error",(err)=>{
    console.log(err.message);
});

