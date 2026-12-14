const path=require("path");
const fs=require("fs");
fs.mkdirSync(path.join(__dirname,"data"),{recursive:true});
const  students = [
    { id: 1, name: "Rahul", marks: 85 },
    { id: 2, name: "Aman", marks: 45 },
    { id: 3, name: "Rohit", marks: 92 }
];
const text=JSON.stringify(students);   //JavaScript value/object into a JSON-formatted string.
const p=path.join(__dirname,"data","students.json")

fs.writeFileSync(p,text);
const data=fs.readFileSync(p,"utf8");
const obj=JSON.parse(data);
let result=obj.filter(x=>x.marks>50)
console.log(result)
