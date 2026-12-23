const mongoose=require("mongoose")

const post_schema=new mongoose.Schema({
    title:String,
    location:String,
    image:String,
    caption:[],
    userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user",
    required: true,
    username:String,
    user_profile:String
  },
})

module.exports=post_schema