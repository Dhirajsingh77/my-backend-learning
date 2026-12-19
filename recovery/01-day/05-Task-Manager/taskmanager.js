const { readFile } = require("fs");
const fs=require("fs/promises");
const path=require("path");
await fs.mkdir(path.join(__dirname,"data"),{recursive:true});
const p= path.join(__dirname,"data","tasks.json");
await fs.writeFile(p,"[]");
const text=await fs.readFile(p,"utf8");
const obj=JSON.parse(text);

async function addTask(title){
    let id=Date.now();
    let task={
        "id": id,
        "title": title,
        "completed": false
    };
    taskarr.push(obj);

    const text=JSON.stringify(taskarr);
    await fs.writeFile(p,text);
    console.log("task added successsfully");

}

async function getTasks(){
    console.log(JSON.parse(obj));
}

async function completeTask(id){
    const result=obj.find(x=>x.id===id)
    if (!result) {
        console.log("Task not found");
        return;
    }
    result.completed=true;

    const textjs=JSON.stringify(obj);
    await fs.writeFile(p,textjs);
    console.log("task completed successfully");

}
async function deleteTask(id){
    const result=obj.filter(x=>x.id!==id)
    if(result.length()===obj.length()){
        console.log("task not found");
        return;
}
const objup=JSON.stringify(result)
await fs.writeFile(p,objup);
console.log("task deleted successfully");
}
async function getPendingTask(){
    const result=obj.filter(x=>x.completed==false)
    console.log(result);
}
module.exports={addTask,getTasks,completeTask,deleteTask,getPendingTask};