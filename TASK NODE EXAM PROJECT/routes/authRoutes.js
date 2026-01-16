const r=require("express").Router();
const c=require("../controllers/authController");
r.get("/login",(req,res)=>res.render("login"));
r.get("/register",(req,res)=>res.render("register"));
r.post("/login",c.login);
r.post("/register",c.register);
r.get("/logout",c.logout);
module.exports=r;
