const r=require("express").Router();
const auth=require("../middleware/authMiddleware");
const admin=require("../middleware/adminOnly");
const c=require("../controllers/categoryController");
r.get("/categories",auth,admin,c.getCategories);
r.post("/categories",auth,admin,c.addCategory);
module.exports=r;
