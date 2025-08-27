const express = require("express");
const app = express();

const port = 8080;

app.listen(port,()=>{
    console.log(`Listening on port : ${port}`);
});

app.set("view engine","ejs");
const path = require("path");
app.set("views" , path.join(__dirname,"/views"));

app.get("/:username",(req,res)=>{
    let { username } = req.params;
    const instaData = require("./data.json");
    const data = instaData[username];
    if(data){
        res.render("profilePage.ejs", { data });
    }else{
        res.send("account not found");
    }
});