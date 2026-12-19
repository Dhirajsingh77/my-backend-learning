const { getBooks,saveBooks} = require('../utils/bookStorage.js');
const getAllBooks = async (req, res, next) => {
    try{
        //res.json(await getBooks());
        let books=await getBooks();
        let { search, maxPrice, sort, page = 1, limit = 5 } = req.query;        if (search) {
            books=books.filter(book=>
                book.title.toLowerCase().includes(search.toLowerCase())
            );
        }
        if (maxPrice !== undefined) {
    books = books.filter(book =>
        book.price <= Number(maxPrice)
    );
    }
    if (sort === "asc") {
    books.sort((a, b) => a.price - b.price);
}

if (sort === "desc") {
    books.sort((a, b) => b.price - a.price);
}  
const start = (page - 1) * limit;
const end = start + limit;
const total = books.length;
const totalPages = Math.ceil(total / limit);
const result = books.slice(start, end);

const ans={
    "total": total,
    "page": page,
    "limit": limit,
    "totalPages": totalPages,
    "data": result
}

res.json(ans)


    }
    catch(err){
        return next(err);
    }
};
const getBooksbyid = async (req, res, next) => {
    try{
        const err=new Error("id not found");
        err.status=404;
        const id=Number(req.params.id);
        const books=await getBooks();
        const result=books.find(x=>x.id===id);
        if(!result){return next(err)}
        res.json(result);
    }
    catch(err){
        return next(err);
    }
};

const postBooks=async (req,res,next)=>{
    try{
        const err1=new Error("invalid name");
        err1.status=400;
        const err2=new Error("invalid price");
        err2.status=400;
        const books=await getBooks();
        const {title,price}=req.body ?? {};
        if (typeof title !== 'string' || !title.trim()) {
        return next(err1);
    }
        if(!Number.isFinite(price) || price <= 0)
        return next(err2);
    const id = Math.max(0, ...books.map(x => x.id)) + 1;
    const book = { id: id, title:title.trim(),price:price };
    books.push(book);
    await saveBooks(books);
    res.status(201).json(book);
    }
    catch(err){
        return next(err);
    }
};
const deleteBooks=async (req,res,next)=>{
    try{const err=new Error("id not found");
        err.status=404;
        const id=Number(req.params.id);
        let books=await getBooks();
        const check=books.find(x=>x.id===id);
        if(!check)return next(err)
        books=books.filter(x=>x.id!==id);
        await saveBooks(books);
        res.status(200).json({"msg":"book deleted successfully"});
    }
    catch(err){
        return next(err);
    }
}
module.exports={getAllBooks,getBooksbyid,postBooks,deleteBooks};