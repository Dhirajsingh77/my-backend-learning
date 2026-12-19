const bcrypt=require("bcrypt");
async function main(){
    try{
        const hash=await bcrypt.hash("Dhiraj@123",12);
        console.log(hash)
        const correct=await bcrypt.compare("Dhiraj@123",hash);
        const incorrect=await bcrypt.compare("Anish@123",hash);
        console.log(correct);
        console.log(incorrect);
    }
    catch(err){
        console.error(err.message);
        process.exitCode=1;
    }
}
main();