const fs = require("fs");
console.log("program started");
const data=fs.readFileSync("data.txt","utf8");
console.log(data);


console.log("pragram finished");
