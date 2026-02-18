// const express = require("express");
// const app = express();

// app.get("/api/users",(req, res) =>{           //request and response
//   const users = [
//     {}
//   ];

//   res.json(users)
// });

// const x = 10;
// const y = 20;
// console.log(x+y);

// import os from "os";

// console.log(os.platform());
// console.log(os.arch());

const http = require("http");

const server = http.createServer((req,res) =>{
  if(req.url === "/") {
    res.write("Home Page");
    res.end();
  }
})

