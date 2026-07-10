const express=require("express");
const cors=require("cors");
const app=express();
app.use(cors());
app.use(express.json());

app.get("/",(req,res)=>{
    res.json({message:"Smart Waste Management API Running" });
});
const authRoutes = require("./routers/authRoutes");
const binRoutes = require("./routers/binRoutes");
const dashboardRoutes = require("./routers/dashboardRoutes");
const userRoutes = require("./routers/userRoutes");
app.use("/api/auth", authRoutes);
app.use("/api/bins", binRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/users", userRoutes);
module.exports=app;