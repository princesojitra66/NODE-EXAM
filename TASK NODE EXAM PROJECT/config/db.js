const mongoose = require("mongoose");
mongoose.connect("mongodb://localhost:27017/task-exam")
.then(()=>console.log("✅ MongoDB Connected"))
.catch(err=>console.log("❌ Mongo Error:", err));
