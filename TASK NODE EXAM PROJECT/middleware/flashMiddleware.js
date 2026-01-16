module.exports=(req,res,next)=>{
  res.locals.success=req.cookies.success||null;
  res.locals.error=req.cookies.error||null;
  res.clearCookie("success");
  res.clearCookie("error");
  next();
};
