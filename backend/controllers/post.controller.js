const { findByID, insertData, findAllData, findByPostId, updatePostById, findByIdDelete } = require("../utils/utils");
const crypto=require("crypto")
const createpost=async (req,res) => {
    try {
        const userID=req.userID;
    const {title,location,image,caption}=req.body
    if(!title || !location || !image || !caption) return res.status(422).json({message:"insufficient data"})

    const currentUser=findByID(userID)
    if(!currentUser)return res.status(400).json({message:"Please Login again to create Post"})
    
    const newPost={
        id:crypto.randomUUID(),
        title,
        location,
        image,
        caption,
        userID,
        username:currentUser.username,
        user_profile:currentUser.profile_url
    }
    let result=insertData("./db/post.json",newPost)
    if(!result) return res.status(400).json({message:"Failed to create post"})
    
    res.status(201).json({message:"post created Successfully",newPost})
    } catch (error) {
        res.status(500).json({message:"Internal server Error"})
    }
    
}

const fetchAllPost=async (req,res) => {
    try {
        const userID=req.userID
    const allposts=findAllData("./db/post.json")
    const userPost=allposts.filter((post)=>post.userID===userID)
    res.status(200).json({message:"All Post",userPost})
    } catch (error) {
        res.status(500).json({message:"Internal server Error"})
    }
}


const updatePost=async (req,res) => {
try {
        const userID=req.userID
    const {id}=req.params
    const {title,location,image,caption}=req.body

    const currentPost=findByPostId(id);
    if(!currentPost) return res.status(404).json({message:"Unable to find post"});

    if(currentPost.userID !==userID) return res.status(401).json({message:"You are not allowed to edit"})
    
        const updatePost={
            ...currentPost,
            title,
            location,
            image,
            caption
        }
        const result=updatePostById(id,updatePost)
        if(!result) return res.status(400).json({message:"Failed to update post"})
    
    res.status(201).json({message:"post updated Successfully",updatePost})
} catch (error) {
    res.status(500).json({message:"Internal server Error"})
}

}

const deletePost=async (req,res) => {
    try {
        const userID=req.userID
        const {id}=req.params

        const currentPost=findByPostId(id)
        if(!currentPost) return res.status(404).json({message:"Unable to find the post"})
        
        if(currentPost.userID!==userID) return res.status(401).json({message:"you are not allowed to delete."})

        const result=findByIdDelete(id)
        if(!result)return res.status(400).json({message:"Failed to delete"})
        
        res.status(200).json({message:"Post Deleted successfully"})
    } catch (error) {
         res.status(500).json({message:"Internal server Error"})
    }
}

const getOnePost=async(req,res)=>{
    try {
        const userID=req.userID
        const {id}=req.params
        const currentUser=findByID(userID)
        if(!currentUser) return res.status(400).json({message:"Invalid user"})
        const currentPost=findByPostId(id)
        if(!currentPost) return res.status(404).json({message:"Post not Found"})
        if(currentUser.id !==currentPost.userID) return res.status(401).json({message:"you are not allowed to get this post"})
        
        res.status(200).json({message:"post sent successfully",post:currentPost})
    } catch (error) {
        res.status(500).json({message:"Internal server Error"})
    }
}

module.exports={createpost,fetchAllPost,updatePost,deletePost,getOnePost}