const express=require("express");
const app=express();
app.use(express.json());
// CORS pour permettre au frontend (local ou vercel) d'appeler l'API
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Headers", "Content-Type");
  next();
});
app.post("/lead", (req,res)=>{
  console.log("Lead received:", req.body);
  // Ici on pourrait ajouter une sauvegarde DB
  res.json({status:"ok", received: true});
});
const PORT = process.env.PORT || 3001;
app.listen(PORT, ()=>console.log(`Lead API listening on ${PORT}`));
