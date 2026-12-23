const mongoose=require("mongoose")
const user_schema = require("../schema/user.schema")


const USER_MODEL=mongoose.model("user",user_schema)

module.exports=USER_MODEL