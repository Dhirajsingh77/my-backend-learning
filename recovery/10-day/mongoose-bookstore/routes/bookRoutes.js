const router = require("express").Router();
const { list, getOne, create, update,remove } = require("../controllers/bookControllers");

router.get("/", list);
router.get("/:id", getOne);
router.post("/", create);
router.post("/:id", update);
router.delete("/:id", remove);

module.exports = router;