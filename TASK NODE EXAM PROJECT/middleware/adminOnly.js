module.exports=(req,res,next)=>{
  if(req.user.role!=="admin"){
    console.log("🚫 ADMIN ACCESS DENIED:", req.user.email);
    return res.redirect("/tasks");
  }
  console.log("🛡️ ADMIN ACCESS GRANTED:", req.user.email);
  next();
};
