const fs=require("fs/promises");
const path = require("path");
async function main(){
    fs.mkdirSync(path.join(__dirname,"data"),{recursive:true});
    const p=path.join(__dirname,"data","notes.txt");
    try{
        await fs.appendFile(p,"Async/Await is useful");
        const text=await fs.readFile(p,"utf8");
        console.log(text);
    }
    catch(err){
        console.log(err)
    }
    finally{
        console.log("file accessed successfully");
    }
}
main();