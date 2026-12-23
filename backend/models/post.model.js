const mongoose=require("mongoose")
const post_schema = require("../schema/post.schema")

const POST_MODEL=mongoose.model("post",post_schema)

module.exports=POST_MODEL