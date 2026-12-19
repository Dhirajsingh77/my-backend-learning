const mongoose=require("mongoose");
async function connectDB(){
    if(!process.env.MONGODB_URI){
        throw new Error ("MONGODB_URI is missing ");
        
    }
    await mongoose.connect(process.env.MONGODB_URI,{
        serverSelectionTimeoutMS:5000
    });
    console.log("MONGODB CONNECTED");
}
module.exports=connectDB;