
const checkRoles=(...allowedRoles)=>{
    return (req,res,next)=>{
        if(!req.roles)return res.sendStatus(403);
     const isRoles=[...allowedRoles];

     const isEligible= req.roles.some((item)=>isRoles.includes(item));
   if(!isEligible)return res.status(403).json({"error":"you don't have access to this resource"});
   next();
    }
}
module.exports=checkRoles;