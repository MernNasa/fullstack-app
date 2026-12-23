
const JWT=require("jsonwebtoken")
const bcrypt=require("bcrypt");
const USER_MODEL = require("../models/user.model");
const SALT_ROUNDS=10


const register_controller = async(req, res) => {
  try {
    const { username, age, email, password, gender ,profile_url,role} = req.body;

    if (!username || !age || !email || !password || !gender) {
      return res.status(400).json({ message: "insufficent data" });
    }

    const isEmailExist = await USER_MODEL.findOne({email})
    if (isEmailExist) {
      return res.status(409).json({ message: "Email is already register." });
    }

    const hashedPassword=await bcrypt.hash(password,SALT_ROUNDS)

    const newUser = {
      username,
      age,
      email,
      password:hashedPassword,
      gender,
      role,
      profile_url: profile_url || "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png"
    };
    const user= await USER_MODEL.create(newUser)

    user.save()

   

    res.status(201).json({ message: "Register successfully" });
  } catch (error) {
    res.status(500).json({ message: "internal server error", error });
  }
};


const login_controller=async(req, res)=>{
  try {
    const {email,password}=req.body
    if(!email || !password){
      return res.status(400).json({message:"email and password are required"})
    }
    const currentUser=await USER_MODEL.findOne({email})

    if(!currentUser) return res.status(404).json({message:"Email is not register"})
    
      const isMatch= await bcrypt.compare(password,currentUser.password)
    if(!isMatch) return res.status(400).json({message:"password is incorrect"})
    
    const token = JWT.sign({userid:currentUser.id,role:currentUser.role},process.env.JWT_SECRET,{expiresIn:60*60})
    
      // res.status(200).json({message:"Login successfully",token})
     res.cookie("token",token,{
            httpOnly:true,
            sameSite:"strict",
            maxAge:60*60*1000
        })
    res.status(200).json({message:"Login successfully"})
    
  } catch (error) {
    res.status(500).json({message:"Internal server error"})
  }
}

const token_verify_controller=(req,res)=>{
  try {
    const token=req.cookies.token
   JWT.verify(token,process.env.JWT_SECRET,(err,decoded)=>{
    if(err){
         if(err.name==="TokenExpiredError")return res.status(401).json({message:"your token is expired",status:false})
          if(err.name==="JsonWebTokenError") return res.status(401).json({message:"Malware token",status:false})
    }
    console.log(decoded);
     res.status(200).json({message:"token received",status:true})
   })
  
 
  } catch (error) {
    res.status(500).json({message:"Internal server error"})
  }

}

module.exports = { register_controller ,login_controller,token_verify_controller};
