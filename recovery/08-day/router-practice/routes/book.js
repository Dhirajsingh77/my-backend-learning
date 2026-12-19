const express=require("express");
const router=express.Router();
const {getbook,getbookbyid}=require("../controllers/bookcontroller")

router.get("/",getbook)
router.get("/:id",getbookbyid)


module.exports = router;







