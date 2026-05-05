var express = require("express");
var app = express();
const multer=require("multer")
var cors=require("cors")
var fs = require("fs");
var {v4:uuid}=require("uuid")
var jwt=require("jsonwebtoken")
var bodyParser=require("body-parser")
app.use(express.urlencoded({extended:false}))
app.use(bodyParser.json())
app.use(cors())
app.set("view engine", "pug");
app.post("/loginTodos",(req,res)=>{
  //console.log(req.body)
  var fd=JSON.parse(fs.readFileSync(__dirname+"/users.txt").toString());
  var found=fd.find((user)=>{
    if(user.username===req.body.username && user.password===req.body.password ){
      return true
    }
  })
  var username=req.body.username;
  if(found){
    //console.log("in found")
   var token= jwt.sign({...req.body},"shh")
   //console.log(token)
   res.send({msg:"received data",token,username})
  }else{
    res.send({msg:"Authentication failed due to the missmatching credentials"})
  }
  
})
app.get("/home",(req,res)=>{
  res.send({"msg":"in INdex Page"})
})
app.get("/displayName/:name",(req,res)=>{
  res.render("displayName",{"name":req.params.name})
})
app.get("/displayMovies",(req,res)=>{
   var movies=JSON.parse(fs.readFileSync(__dirname+"/movies.json").toString())
 /* var startIndex= +req.params.si || 0;
  var endIndex= +req.params.ei || 10; 
  if(startIndex >=50 || startIndex<=0){
    startIndex=0
  }
 
 //console.log(movies)
 //movies=movies.slice(startIndex,endIndex+startIndex)
  //res.render("movies",{"movies":movies,"startIndex":startIndex,"endIndex":endIndex})*/
  res.send(movies)
})
app.get("/Todos",(req,res)=>{
  var fd=JSON.parse(fs.readFileSync(__dirname+"/todos.txt").toString());
  //console.log(fd)
  //console.log(req.headers.token)
 var found=jwt.verify(req.headers.token,"shh");
 //console.log(found,req.headers.username)
 if(found){
    var userTodos=fd.filter((user)=>{
      if(user.username===req.headers.username ){
        return true
      }
    })
    //console.log(userTodos)
    res.send(userTodos)
  }
else{
  res.send("not found")
}})
app.post("/Todos",(req,res)=>{
  //console.log(req.body);
  var fd=JSON.parse(fs.readFileSync(__dirname+"/todos.txt").toString());
  fd.push({...req.body,"username":req.headers.username,"id":uuid()});
  //console.log(fd);
 fs.writeFileSync(__dirname+"/todos.txt",JSON.stringify(fd))
  res.send({msg:"adding"})
})
app.delete("/Todos",(req,res)=>{
  //console.log(req.body.id)
  var fd=JSON.parse(fs.readFileSync(__dirname+"/todos.txt").toString());
  fd=fd.filter((todo)=>{
    if(todo.id != req.body.id){
      return true
    }
  })
  fs.writeFileSync(__dirname+"/todos.txt",JSON.stringify(fd))
  res.send({msg:"deleted succesfully"})
})
app.put("/todos",(req,res)=>{
  //console.log(req.body);
  var fd=JSON.parse(fs.readFileSync(__dirname+"/todos.txt").toString());
  var fd=fd.filter((todo)=>{
    if(todo.id !== req.body.id ){
      return true
    }else{
      todo.status=req.body.status;
      return true
    }
  })
  fs.writeFileSync(__dirname+"/todos.txt",JSON.stringify(fd))
  res.send({msg:"yeahh updating"})
})
app.listen(3600, () => {
  console.log("server 3600 port lo vintundi");
});