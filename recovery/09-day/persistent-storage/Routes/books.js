const router=require("express").Router();
const {getAllBooks,getBooksbyid,postBooks, deleteBooks}=require("../Controllers/bookController");
router.get("/",getAllBooks);
router.get("/:id",getBooksbyid);
router.post("/",postBooks)
router.delete("/:id",deleteBooks)
module.exports=router;