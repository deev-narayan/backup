const express = require("express");
const app = express();

console.dir(app);

let port = 8080;

app.listen(port,()=>{
    console.log(`app is listening on port ${port}`)
});

app.get("/" , (req,res)=>{
    res.send("you contacted root path");
});
app.get("/:username/:id", (req,res)=>{
    let {username,id} = req.params;
    // console.log(req.params);
    res.send(`welcome to the page of @${username}`);
});
app.get("/search",(req,res)=>{
    let { q }=req.query;
    res.send(`Search result : ${q}`);
});
// app.get("/search",(req,res)=>{
//     res.send("You contacted search path");
// });
// app.get("/help", (req,res)=>{
//     res.send("you contacted help path");
// });
// app.get("*",(req,res)=>{
//     res.send("page not listed");
// });
 //else
// app.use((req,res)=>{
//     console.log('request received');
//      let code = "<h1>HEllow world</h1>";
//      res.send({
//        name: "apple",
//        color:"red",
//      });
// });