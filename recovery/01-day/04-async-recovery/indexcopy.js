const fs=require("fs/promises");
const path = require("path");
async function main(){
   
    try{
        await fs.mkdir(path.join(__dirname,"data"),{recursive:true});
    const p=path.join(__dirname,"data","notes.txt");
    await fs.writeFile(p,"I am learning node.js");
        await fs.appendFile(p,"\nAsync/Await is useful");
        const text=await fs.readFile(p,"utf8");
        console.log(text);
    }
    catch(err){
        console.log(err)
    }
    
}
main();