const express=require("express");
const app=express();
app.use(express.json());
app.post("/lead", (req,res)=>{console.log("Lead received:", req.body); res.json({status:"ok"});});
app.listen(3001, ()=>console.log("Lead API listening on 3001"));
