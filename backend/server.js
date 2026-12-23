require("dotenv").config()
const express=require("express")
const cors=require("cors")
const publicRoute = require("./routes/public.routes")
const usersRoute = require("./routes/usersRoute.routes")
const authentication = require("./middlewares/authentication")
const connectDB = require("./config/db/db")
const cookie_parser=require("cookie-parser")
const app=express()
app.use(express.json())
app.use(cookie_parser())
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))

connectDB()
app.get("/health",(req,res)=>{
    res.status(200).json({message:"Server health is good."})
})

// Routes

app.use("/v1",publicRoute)

app.use("/v1/posts",authentication,usersRoute)

const port=process.env.PORT || 8080
app.listen(port,()=>{
    console.log("server is running");
})