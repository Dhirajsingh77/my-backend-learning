//your weaknesses in variable tracking, find(), JSON, async/await and error handling.
const fs=require("fs/promises");
const path=require("path");
async function updateMarks(id, newMarks) {
try{ 
const p=path.join(__dirname,"students.json");
const text=await fs.readFile(p,"utf8");
const obj=JSON.parse(text);
const result=obj.find(x=>x.id==id);
if(result===undefined){console.log("id not found");return;}
result.marks=newMarks;
const data=JSON.stringify(obj);
await fs.writeFile(p,data);

}
catch(err){
if(err.code==="ENOENT")console.log("file does not exist");
else console.error(err.message);
}

}
updateMarks(0,95);