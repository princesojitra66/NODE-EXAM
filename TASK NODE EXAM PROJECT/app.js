const express = require("express");
const cookieParser = require("cookie-parser");
require("./config/db");

const app = express();
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

// GLOBAL LOGGER
app.use((req, res, next) => {
  console.log("--------------------------------------------------");
  console.log("➡️ METHOD :", req.method);
  console.log("➡️ URL    :", req.originalUrl);
  console.log("➡️ TIME   :", new Date().toLocaleString());
  console.log("--------------------------------------------------");
  next();
});

app.use(require("./middleware/flashMiddleware"));
app.set("view engine", "ejs");

app.use("/", require("./routes/authRoutes"));
app.use("/", require("./routes/taskRoutes"));
app.use("/", require("./routes/categoryRoutes"));

app.listen(3000, () => console.log("🚀 Server running at http://localhost:3000"));
