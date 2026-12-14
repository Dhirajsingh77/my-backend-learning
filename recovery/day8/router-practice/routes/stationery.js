const express=require("express");
const router=express.Router();

const {getstationery,getstationerybyid}=require("../controllers/stationerycontroller")

 router.get("/",getstationery)

 router.get("/:id",getstationerybyid)


 module.exports=router;