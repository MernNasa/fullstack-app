const mongoose=require("mongoose")


const connectDB=async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URL)
        console.log("DB connected successufully");
    } catch (error) {
        console.log("Failed to connect DB");
        console.log(error);
    }
}

module.exports=connectDB