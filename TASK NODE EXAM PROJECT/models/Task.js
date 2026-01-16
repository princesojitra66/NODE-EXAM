const mongoose = require("mongoose");
module.exports = mongoose.model("Task", new mongoose.Schema({
  title:String,
  category:{type:mongoose.Schema.Types.ObjectId,ref:"Category"},
  user:{type:mongoose.Schema.Types.ObjectId,ref:"User"}
}));
