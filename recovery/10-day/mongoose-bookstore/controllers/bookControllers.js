const mongoose=require("mongoose");
const Book=require("../models/bookModel");
function fail (status,message){
    return Object.assign(new Error(message),{status});
}
function validId(id){
    if(!mongoose.isObjectIdOrHexString(id)){
        throw fail(400,"Invalid book id");
    }
}
function bookInput(body, partial = false) {
    if (!body || typeof body !== "object" || Array.isArray(body)) {
        throw fail(400, "Invalid body");
    }
    const out = {};
    for (const key of Object.keys(body)) {
        if (!["title", "author", "price", "available"].includes(key)) {
    throw fail(400, "Unknown field");
}
    }
    if (!partial || "title" in body) {
        if (typeof body.title !== "string" ||
            !body.title.trim() || body.title.trim().length > 200) {
            throw fail(400, "Invalid title");
        }
        out.title = body.title.trim();
    }
    if (!partial || "author" in body) {
    if (typeof body.author !== "string" ||
        !body.author.trim() ||
        body.author.trim().length > 200) {
        throw fail(400, "Invalid author");
    }

    out.author = body.author.trim();
}
    if (!partial || "price" in body) {
        if (!Number.isFinite(body.price) || body.price < 1) {
            throw fail(400, "Invalid price");
        }
        out.price = body.price;
    }
    if ("available" in body) {
        if (typeof body.available !== "boolean") {
            throw fail(400, "Invalid availability");
        }
        out.available = body.available;
    }
    if (partial && !Object.keys(out).length) throw fail(400, "Empty update");
    return out;
}
exports.list = async (req, res, next) => {
    try {
        res.json(await Book.find().sort({ _id: 1 }).limit(100));
    } 
    catch (err) {
         next(err); }
};

exports.getOne = async (req, res, next) => {
    try {
        validId(req.params.id);
        const book = await Book.findById(req.params.id);
        if (!book) throw fail(404, "Book not found");
        res.json(book);
    }
    catch (err) { 
        next(err); }
};

exports.create = async (req, res, next) => {
    try {
        const book = await Book.create(bookInput(req.body));
        res.status(201).json(book);
    }
    catch (err) {
         next(err); }
};
exports.update=async (req,res,next)=>{
    try{
        validId(req.params.id);
        const changes=bookInput(req.body,true);
        const book=await Book.findByIdAndUpdate(
            req.params.id,{$set:changes},
            {returnDocument:"after",runValidators:true}
        );
        if(!book)throw fail(404,"Book not found");
        res.json(book);

    }
    catch(err){
        next(err);
    }
};
exports.remove=async(req,res,next)=>{
    try{
        validId(req.params.id);
        const book=await Book.findByIdAndDelete(req.params.id);
        if(!book)throw fail(404,"Book not found");
        res.status(204).end();
    }
    catch (err) {
        next(err);
    }
}
