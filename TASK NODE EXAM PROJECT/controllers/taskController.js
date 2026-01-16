const Task=require("../models/Task");
const Category=require("../models/Category");

exports.getTasks=async(req,res)=>{
  console.log("📋 FETCH TASKS:", req.user.email);
  const tasks=req.user.role==="admin"
    ? await Task.find().populate("user category")
    : await Task.find({user:req.user.id}).populate("category");
  console.log("📊 TOTAL TASKS:", tasks.length);
  res.render("tasks",{tasks,user:req.user});
};

exports.addTask=async(req,res)=>{
  console.log("➕ ADD TASK:", req.body.title);
  await Task.create({
    title:req.body.title,
    category:req.body.category,
    user:req.user.id
  });
  console.log("✅ TASK CREATED");
  res.cookie("success","Task added");
  res.redirect("/tasks");
};

exports.getEditTask=async(req,res)=>{
  console.log("✏️ OPEN EDIT:", req.params.id);
  const task=await Task.findById(req.params.id);
  const categories=await Category.find();
  if(task.user.toString()!==req.user.id && req.user.role!=="admin"){
    console.log("🚫 EDIT BLOCKED");
    return res.redirect("/tasks");
  }
  res.render("editTask",{task,categories});
};

exports.updateTask=async(req,res)=>{
  console.log("✏️ UPDATE TASK:", req.params.id);
  const task=await Task.findById(req.params.id);
  if(task.user.toString()!==req.user.id && req.user.role!=="admin"){
    console.log("🚫 UPDATE BLOCKED");
    return res.redirect("/tasks");
  }
  task.title=req.body.title;
  task.category=req.body.category;
  await task.save();
  console.log("✅ TASK UPDATED");
  res.cookie("success","Task updated");
  res.redirect("/tasks");
};

exports.deleteTask=async(req,res)=>{
  console.log("🗑️ DELETE TASK:", req.params.id);
  await Task.findByIdAndDelete(req.params.id);
  console.log("✅ TASK DELETED");
  res.cookie("success","Task deleted");
  res.redirect("/tasks");
};
