const express = require('express')
const app=express()
app.use("/register",(req,res)=>{
    console.log("responding")
})
app.listen(3000, ()=>{console.log("Server is successfully on port 3000")})
