const jwt =require('jsonwebtoken');
require('dotenv').config();
const jwtAuthMiddleware =(req,res,next)=>{
    const authorization =req.headers.authorization;
    if(!authorization){
        return res.this.status(404).json({message:"token not found"})
    }
    const token =req.headers.authorization.split(' ')[1];
    if(!token){
        return res.status(401).json({message:"unauthorized"})
    }
    try {
        const decode = jwt.verify(token,process.env.SECRET_KEY)
        req.user =decode;
        next();
    } catch (error) {
        return next(error)
    }
}

const generateToken =(userData)=>{
    return jwt.sign(userData,process.env.SECRET_KEY,{expiresIn:1000000000});
}

module.exports={jwtAuthMiddleware,generateToken};