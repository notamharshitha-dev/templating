var express = require("express");
var app = express();
var fs = require("fs");
app.set("view engine", "pug");
app.get("/home",(req,res)=>{
  res.send("In index page")
})
app.get("/displayName/:name",(req,res)=>{
  res.render("displayName",{"name":req.params.name})
})
app.get("/displayMovies{/:si}{/:ei}",(req,res)=>{
  var startIndex= +req.params.si || 0;
  var endIndex= +req.params.ei || 10; 
  if(startIndex >=50 || startIndex<=0){
    startIndex=0
  }
  var movies=JSON.parse(fs.readFileSync(__dirname+"/movies.json").toString())
 //console.log(movies)
 movies=movies.slice(startIndex,endIndex+startIndex)
  res.render("movies",{"movies":movies,"startIndex":startIndex,"endIndex":endIndex})
})
app.listen(3600, () => {
  console.log("server 3600 port lo vintundi");
});