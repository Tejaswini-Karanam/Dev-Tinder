const express=require('express');
const app=express()
const port =3000;
app.use("/",(req,res)=>{
    console.log("In dashboard!")
})
app.use("/hello",(req,res)=>{
console.log("Hello")    
})
app.use("/test",()=>{
    console.log("Hello from server!")
})
app.listen(port,()=>{console.log("listening to the port 3000")})