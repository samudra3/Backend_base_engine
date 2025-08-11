const jwt= require('jsonwebtoken');


const refresh=(req,res)=>{
   try{
    const r_token= req.cookies.jwt;
    if(!r_token)return res.status(401).send("token required");

    const isValidJwt= jwt.verify(r_token,process.env.JWT_REFRESH_SECRET);
    if(!isValidJwt) return res.status(500).send({"message":"Invalid or expired token"});

    // otherwise create the new access token and send it again


    const newToken= jwt.sign(isValidJwt,process.env.JWT_SECRET);
    res.json({"accessToken":newToken});
   }
   catch(e){
next(e)
  }

}
module.exports=refresh;