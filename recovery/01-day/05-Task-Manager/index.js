const a=require("./taskmanager");

async function main(){
const command=process.argv[2];
const title=process.argv[3];
try{
if (command=="add"){
a.addTask(title);
}
if (command=="list"){
a.getTasks();
}
if (command=="complete"){
a.completeTask(Number(title));
}
if (command=="delete"){
a.deleteTask(Number(title));
}
if (command=="pending"){
a.getPendingTask();
}}
catch(err){
    console.log("error found");
}
}
main();