const jwt=require('jsonwebtoken');
const User=require('../models/users');
const bcrypt=require('bcrypt');
const fs=require('fs');
const path=require('path');
const { validationResult } = require('express-validator');
const privateKey= fs.readFileSync(path.join(__dirname,'../keys/private.keys'),'utf-8');

const login= async (req,res)=>{
  try{
      //checking if the user exist
      const error= validationResult(req);
      if(!error.isEmpty())return res.status(403).send(error.array());
      const {username,password}= req.body;
      const isUserExist= await User.findOne({name:username});
      console.log(isUserExist)
      if(!isUserExist) return res.json({"message":"you should register first"});


      //verifying the password
  const isPswd= bcrypt.compare(password,isUserExist.password);
  if(!isPswd)return res.status(401).send({"message":"wrong password"});
 const roles= isUserExist.roles;
  const accesToken= jwt.sign({username,roles},privateKey,{
    algorithm:'RS256',
    expiresIn:"5m"
  });
  const refreshToken= jwt.sign({username},process.env.JWT_REFRESH_SECRET,{expiresIn:"7d"});
  await User.updateOne({name:username},{refreshToken});
  const isProduction=process.env.production=="production";
  //sending the refresh token and access token
  res.cookie('jwt',refreshToken,{
      httpOnly:true,
      secure:isProduction,
      sameSite:'strict',
      maxAge:7*24*60*60*1000
  })
  res.json({"access-token":accesToken});

  }catch(err){
    next(err);
  }

}

module.exports=login;