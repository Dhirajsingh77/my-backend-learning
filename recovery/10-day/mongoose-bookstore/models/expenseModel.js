const mongoose=require("mongoose");
const expenseSchema=new mongoose.Schema ({
    title:{type:String,required:true},
    amount:{type:Number,required:true,min:1},
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    }
},
{timestamps:true}
)
const Expense=mongoose.model("Expense",expenseSchema);
module.exports=Expense;