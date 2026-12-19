require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("../config/db");
const User = require("../models/userModel");
const Expense = require("../models/expenseModel");

// creating user and expense and using ref
async function main() {
    try {
        await connectDB();

        const user = await User.create({
            name: "dhiraj",
            email: "abc234@gmail.com"
        });

        console.log(user);

        const expense = await Expense.create({
            title: "food",
            amount: 500,
            user: user._id
        });

        console.log(expense);

    } catch (err) {
        console.error(err.message);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
}

async function popu(){
    try{
        await connectDB();
        const user = await User.findOne({
            email:"abc234@gmail.com"
        });
        console.log(user)
        const expense=await Expense.find({
            user: user.id
        })
        const populated=await Expense.find({
            user:user._id
        }).populate("user","name email");
        console.log(populated);


    }
    catch(err){
        console.error(err.message);
        process.exitCode=1;
    }
    finally{
        await mongoose.disconnect();
    }}
    popu()