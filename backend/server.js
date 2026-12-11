const express=require("express")
const cors=require("cors")
const publicRoute = require("./routes/public.routes")
const usersRoute = require("./routes/usersRoute.routes")
const authentication = require("./middlewares/authentication")

const app=express()
app.use(express.json())
app.use(cors({
    origin:"https://timepass-fullstack.vercel.app"
}))

app.get("/health",(req,res)=>{
    res.status(200).json({message:"Server health is good."})
})

// Routes

app.use("/v1",publicRoute)

app.use("/posts",authentication,usersRoute)

app.listen(8090,()=>{
    console.log("server is running");
})