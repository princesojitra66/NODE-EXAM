const jwt = require("jsonwebtoken");
module.exports = (req,res,next)=>{
  const token = req.cookies.token;
  if(!token){
    console.log("❌ AUTH FAILED: No token");
    return res.redirect("/login");
  }
  try{
    const decoded = jwt.verify(token,"SECRET_KEY");
    req.user = decoded;
    console.log("✅ AUTH SUCCESS:", decoded.email, decoded.role);
    next();
  }catch{
    console.log("❌ AUTH FAILED: Invalid token");
    res.redirect("/login");
  }
};
