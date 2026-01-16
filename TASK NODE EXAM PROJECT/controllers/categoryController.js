const Category=require("../models/Category");

exports.getCategories=async(req,res)=>{
  console.log("📂 VIEW CATEGORIES");
  const categories=await Category.find();
  res.render("categories",{categories});
};

exports.addCategory=async(req,res)=>{
  console.log("📂 ADD CATEGORY:", req.body.name);
  try{
    await Category.create({name:req.body.name});
    console.log("✅ CATEGORY ADDED");
    res.cookie("success","Category added");
  }catch{
    console.log("❌ CATEGORY EXISTS");
    res.cookie("error","Category exists");
  }
  res.redirect("/categories");
};
