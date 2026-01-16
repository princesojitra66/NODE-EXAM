const r=require("express").Router();
const auth=require("../middleware/authMiddleware");
const admin=require("../middleware/adminOnly");
const t=require("../controllers/taskController");
const Category=require("../models/Category");

r.get("/tasks",auth,t.getTasks);
r.get("/add",auth,async(req,res)=>{
  const categories=await Category.find();
  res.render("addTask",{categories});
});
r.post("/add",auth,t.addTask);
r.get("/edit/:id",auth,t.getEditTask);
r.post("/edit/:id",auth,t.updateTask);
r.get("/delete/:id",auth,admin,t.deleteTask);
module.exports=r;
