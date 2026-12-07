const express=require("express")
const authentication = require("../middlewares/authentication")
const { createpost, fetchAllPost, updatePost, deletePost, getOnePost } = require("../controllers/post.controller")

const usersRoute =express.Router()

usersRoute.post("/createpost",createpost)
usersRoute.get("/allpost",fetchAllPost)

usersRoute.put("/updatepost/:id",updatePost)

usersRoute.delete("/deletepost/:id",deletePost)

usersRoute.get("/onepost/:id",getOnePost)
module.exports=usersRoute