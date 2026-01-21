// Assignment3
// Part3
// Q1
// Node.js event loop is a mechanism that allow JavaScript to execute asynchronous code in a single thread environment, it checks
// two queues:
// 1-macrotask: which handle phases which are:
//    A-Phase1: callbacks of timers
//    B-phase2: callbacks of I/O operations
//    C-phase3: callbacks of setImmediate
//    D-phase4: close events
// 2-microtask: handle callbacks of promises and callbacks of process.nextTic
// Event loop first handle the synchronous code then microtask then macrotask
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Q2
// LibUV is written using C++ has 4 threads in Node.js,it's role in Node JS that it has operations that are not handled in main theread
// these operations are:
// 1-Cryptography
// 2-DNS
// 3-Compression
// 4-Asynchronous operations
/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Q3
// Node.js handle asynchronous operation under the hood of LibUV as it is being handled in the 4 threads of LibUV
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Q4
// The diiference between Call Stack,Event Queue and Event loop in Node.js is:
// *Call Stack is used to handle calls of functions and then when the calls finished it goes out of callstack and resumes execution where it 
//  lefts off in the last of code listing
// *Event Queue used to handle callbacks of timers one after the other and also callbacks of I/O operations and setImmediate
// *Event Loop used to allow JavaScript to execute asynchronous code in a single thread first the synchronous code then microtask then 
//  macrotask
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Q5
// Node.js thread pool is the LibUV that takes place in Node.js has by default 4 threads
// to set the thread pool size the code is:set UV_THREADPOOL_SIZE= number of threads 
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Q6
// Node.js handle blocking and non-blocking execution as:
// *blocking execution handle the code synchronously so there could be time
//  where certain code isn't execuded until the above code happened 
//  Ex. const fs=require("node:fs");
//  const data=fs.readFileSync("./data.md");
//  console.log(data);
//  anotherFunc();
//  in the above Ex. anotherFunc() willnot be executed until data and console.log happened so if there is error in data anotherFun() will
//  be blocked
// *non-blocking execution handle the code asynchronously so code could be handle before code before it 
// Ex. const fs=require("node:fs");
// const data=fs.readFile("./data",(data,err)=>{
// if(err){
//  throw err;
// }
// console.log(data)
// })
// anotherFun();
// anotherFun() will be executed before data as if there is err code will not be blocked until the above code of data finished
/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
//=========================================================================================================================================//
// Assignment4
// Part1
// Q1  
// const express=require("express");
// const fs=require("node:fs");
// const app=express();
// const port=3000;
// app.listen(port,()=>{
//     console.log("app is running on port",port);
// })
// app.post("/addUser",express.json(),(req,res,next)=>{
//    let theUser=fs.readFileSync("./user.json",{encoding:"utf-8"});
//    req.theUser=JSON.parse(theUser);
//    const exist=req.theUser.find((ele)=>{
//     return ele.email===req.body.email;
// })
//    if(exist){
//      return res.send({message:"Email already exists"});
//    }
//     next();
// },(req,res,next)=>{
//     req.theUser.push(req.body);
//     fs.writeFileSync("./user.json",JSON.stringify(req.theUser));
//     res.send({message:"User added successfully"})
// })
/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Q2
// const express=require("express");
// const fs=require("node:fs");
// const app=express();
// const port=3000;
// app.listen(port,()=>{
//     console.log("app is running on port",port);
// })
// app.patch("/updateUser/:id",express.json(),(req,res,next)=>{
//     const id=Number(req.params.id);
//     let userDetails=fs.readFileSync("./user.json",{encoding:"utf-8"});
//     req.userDetails=JSON.parse(userDetails);
//     let checkExist=req.userDetails.findIndex((ele)=>{
//         return ele.id===id;
//     })
//     if(checkExist==-1){
//         return res.send({"message":"User ID not found"});  
//     }
//     req.id=checkExist;
//     next();
// },(req,res,next)=>{
//     Object.assign(req.userDetails[req.id],req.body);
//     fs.writeFileSync("./user.json",JSON.stringify(req.userDetails));
//     res.send({"message":"User age updated successfully"});
// })
/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Q3
// const express=require("express");
// const fs=require("node:fs");
// const app=express();
// const port=3000;
// app.listen(port,()=>{
//     console.log("app is running on port",port);
// })
// app.delete("/deleteUser/:id",(req,res,next)=>{
//     const id=req.params.id;
//     const userDetails=fs.readFileSync("./user.json",{encoding:"utf-8"});
//     req.userDetails=JSON.parse(userDetails);
//     const checkExist=req.userDetails.findIndex((ele)=>{
//         return ele.id==id;
//     })
//     if(checkExist==-1){
//         res.send({"message":"User ID not found"});
//     }
//     req.id=checkExist;
//     next();
// },(req,res,next)=>{
//     req.userDetails.splice(req.id,1);
//     fs.writeFileSync("./user.json",JSON.stringify(req.userDetails));
//     res.send({"message":"User deleted successfully"});
// })
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Q4
// const express=require("express");
// const fs=require("node:fs");
// const path=require("node:path");
// const app=express();
// const port=3000;
// app.listen(port,()=>{
//     console.log("app is running on port",port);
// })
// app.get("/user/getByName",(req,res,next)=>{
//     const name=req.query.name;
//     console.log(name);
//     const userDetails=fs.readFileSync('./user.json',{encoding:"utf-8"});
//     req.userDetails=JSON.parse(userDetails);
//     const nameExist=req.userDetails.find((ele)=>{
//         return ele&&ele.name==name;
//     })
//     if(!nameExist){
//         res.send({"message":"User name not found"});
//     }
//     next();
// },(req,res,next)=>{
//     res.sendFile(path.resolve("./user.json"));
// })
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Q5
// const express=require("express");
// const path=require("node:path");
// const app=express();
// const port=3000;
// app.listen(port,()=>{
//     console.log("app is running on port",port);
// })
// app.get("/user",(req,res,next)=>{
//     res.sendFile(path.resolve("./user.json"));
// })
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Q6
// const express=require("express");
// const fs=require("node:fs");
// const path=require("node:path");
// const app=express();
// const port=3000;
// app.listen(port,()=>{
//     console.log("app is running on port",port);
// })
// app.get("/user/filter",express.json(),(req,res,next)=>{
//     const minAge=req.query.minAge;
//     console.log("param min age: ",minAge);
//     const userDetails=fs.readFileSync("./user.json",{encoding:"utf-8"});
//     req.userDetails=JSON.parse(userDetails);
//     let filterMinAge=req.userDetails.filter((ele)=>{
//         return ele.age>minAge;
//     });
//     if(filterMinAge.length==0){
//        return res.send({"message":"no user found"});
//     }
//     req.minAgeValues=filterMinAge;
//     next();
// },(req,res,next)=>{
//     res.send(req.minAgeValues);
// })
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Q7
// const express=require("express");
// const fs=require("node:fs");
// const path=require("node:path");
// const app=express();
// const port=3000;
// app.listen(port,()=>{
//     console.log("app is running on port",port);
// })
// app.get("/user/:id",(req,res,next)=>{
//     const id=req.params.id;
//     const userDetails=fs.readFileSync("./user.json",{encoding:"utf-8"});
//     req.userDetails=JSON.parse(userDetails);
//     const exist=req.userDetails.findIndex((ele)=>{
//         return ele&&ele.id==id;
//     })
//     if(exist==-1){
//         return res.send({"message":"User not found"});
//     }
//     req.index=exist;
//     next();
// },(req,res,next)=>{
//     res.send(req.userDetails[req.index]);
// })