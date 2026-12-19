const mongoose=require("mongoose");
const bcrypt=require("bcrypt");
const User = require("../models/userModel");
function fail(status, message) {
    return Object.assign(new Error(message), { status });
}
async function register(req,res,next)
{try{
const {name,email,password}=req.body ?? {};
if(typeof name !== "string"|| !name.trim()) throw fail(400,"Invalid name")
if (typeof email !== "string" ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    throw fail(400, "Invalid email");
}
if (typeof password !== "string" ||
    password.length < 15 ||
    Buffer.byteLength(password, "utf8") > 72) {
    throw fail(400, "Invalid password");
}
const normalizedEmail = email.trim().toLowerCase();
const user=await User.findOne({
    email:normalizedEmail
});
if (user) {
    throw fail(409, "Email already exists");
}
if(!user){
    const hash=await bcrypt.hash(password,12);
    const user=await User.create({
        name:name,email:normalizedEmail,passwordHash:hash
    });
    res.status(201).json({"user id":user._id,"name":user.name,"email":user.email,})
}
}
catch(err){
    next(err);
}}
module.exports={register}
