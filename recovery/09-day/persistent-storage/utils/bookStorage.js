const fs=require("fs/promises");
const path=require("path");

const p = path.join(__dirname, "../data/books.json");
async function getBooks(){
    try{
        let data=await fs.readFile(p,"utf8");
        data=JSON.parse(data);
        return data;
    }
    catch(err){
        throw err;
    }
}
async function saveBooks(books){
    try{
        
        await fs.writeFile(p,JSON.stringify(books));


    }
    catch(err){
        throw err;
    }
}

module.exports={getBooks,saveBooks};