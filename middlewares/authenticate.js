const jwt= require('jsonwebtoken');
const fs=require('fs');
const path=require('path');
const publicKey= fs.readFileSync(path.join(__dirname,'../keys/public.keys'),'utf-8');

const authMiddleware=(req,res,next)=>{
    const userPass= req.headers?.authorization || req.headers.Authorization;
    if(!userPass) return res.sendStatus(401);
// here you retrieve your token from the header
    const token= userPass.split(" ")[1];
    // now verify the token with the help of jwt
try{
    const verifyToken= jwt.verify(token,publicKey);
    req.user=verifyToken.username;
    req.roles=verifyToken.roles;
}catch(e){
    if(e.name=='TokenExpiredError'){
       return res.status(401).send("token expired error-you should visit refresh page");
    }
    else if(e.name=='JsonWebTokenError'){
      return  res.status(403).send('invalid token');
    }
    else{
      return  res.status(500).send('authentication failed');
    }
}
next();


}
module.exports=authMiddleware;