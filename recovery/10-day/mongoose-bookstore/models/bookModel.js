const mongoose=require("mongoose");
const bookSchema=new mongoose.Schema({
    title:{type:String,required:true,trim:true,maxlength:200 },
    author:{type:String,required:true,maxlength:200},
    price:{type:Number,required:true,min:1},
    available:{type:Boolean,default:true}
    },
    {timestamps:true}
);
const Book=mongoose.model("Book",bookSchema);
module.exports=Book;