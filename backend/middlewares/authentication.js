const JWT = require("jsonwebtoken");
const JWT_SECRET = "nv854y854y0m5nhym8n0hyn0yh5ny08hyn";

const authentication = (req, res, next) => {
  try {
    // const token = req.headers.authorization?.split(" ")[1];
    const token = req.cookies.token;
    if(!token) return res.status(404).json({message:"NO Token Provided"})
    JWT.verify(token, JWT_SECRET, (err, decoded) => {
      if (err) {
        if (err.name === "TokenExpiredError")
          return res
            .status(401)
            .json({ message: "your token is expired", status: false });
        if (err.name === "JsonWebTokenError")
          return res
            .status(401)
            .json({ message: "Malware token", status: false });
      }
      req.userID=decoded.userid
      next()
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

module.exports=authentication
