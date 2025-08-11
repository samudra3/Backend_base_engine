const User= require('../models/users')
const bcrypt= require('bcrypt');
const {validationResult}=require('express-validator');

const register= async(req,res)=>{
    const{username,password}=req.body;
    const error= validationResult(req);
    if(!error.isEmpty())return res.status(403).send(error.array());
    console.log(username,password);
     try{
        const isUserExist= await User.findOne({name:username});
        if(isUserExist)return res.status(401).send({"message":"user already exist"});
        const hashedPassword= await bcrypt.hash(password,10);
        const newUser= await User.create({name:username,password:hashedPassword});
        res.status(200).send(newUser);
        }catch(e){
next(e);
        }
}

module.exports=register;
