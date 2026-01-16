const User=require("../models/User");
const bcrypt=require("bcryptjs");
const jwt=require("jsonwebtoken");

exports.register=async(req,res)=>{
  console.log("📝 REGISTER:", req.body.email);
  try{
    const {name,email,password}=req.body;
    const hash=await bcrypt.hash(password,10);
    await User.create({
      name,email,password:hash,
      role:email==="admin@gmail.com"?"admin":"user"
    });
    console.log("✅ REGISTER SUCCESS");
    res.redirect("/login");
  }catch(err){
    console.log("❌ REGISTER ERROR:", err.message);
    res.redirect("/register");
  }
};

exports.login=async(req,res)=>{
  console.log("🔐 LOGIN:", req.body.email);
  const user=await User.findOne({email:req.body.email});
  if(!user || !await bcrypt.compare(req.body.password,user.password)){
    console.log("❌ LOGIN FAILED");
    return res.redirect("/login");
  }
  const token=jwt.sign(
    {id:user._id,email:user.email,role:user.role},
    "SECRET_KEY",{expiresIn:"1h"}
  );
  res.cookie("token",token,{httpOnly:true});
  console.log("✅ LOGIN SUCCESS:", user.role);
  res.redirect("/tasks");
};

exports.logout=(req,res)=>{
  console.log("👋 LOGOUT:", req.user?.email);
  res.clearCookie("token");
  res.redirect("/login");
};
