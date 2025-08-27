const express = require("express");
const app = express();
const port = 8080;

app.set("view engine","ejs");
const path = require("path");
app.set("views" , path.join(__dirname,"/views"));

app.listen(port,()=>{
    console.log(`app is listening on port : ${port}`);
});

app.get("/Portfolio/:username",(req,res)=>{
    let { username } = req.params;
    const PortfolioData = require("./data.json");
    const data = PortfolioData[username];
    if(data){
        res.render("page.ejs",{ data });
    }else{
        res.send("No any Portfolio generated yet");
    }
});