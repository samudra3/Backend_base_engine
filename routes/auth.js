const express=require('express');
const router= express.Router();
const register=require('../controllers/register');
const login= require('../controllers/login');
const refresh= require('../controllers/refresh');
const authMiddleware=require('../middlewares/authenticate');
const checkRoles=require('../middlewares/checkRoles');
const Roles=require('../config/roles');
const logger=require('../utils/logs');
const {body}= require('express-validator');

router.post('/register',[body('username')
    .notEmpty().withMessage("you shouldn't left this field empty")
    .isLength({min:3}).withMessage("you should have atleast 3 character")
    .trim()
    .escape(),
    body('password')
    .isLength({min:6}).withMessage('your password length atleast of length 6')
    .custom(value=>{
        if(value.includes("1234")){
            throw new Error('too simple to crack');
        }
        return true;
    })
    ],register);
router.post('/login',[body('username')
.notEmpty().withMessage("you shouldn't left this field empty")
.isLength({min:3}).withMessage("you should have atleast 3 character")
.trim()
.escape(),
body('password')
.isLength({min:6}).withMessage('your password length atleast of length 6')
.custom(value=>{
    if(value.includes("1234")){
        throw new Error('too simple to crack');
    }
    return true;
})
],login);
router.get('/detail',authMiddleware,checkRoles(Roles.user),(req,res)=>{
    logger.info(`query done by ${req.user} with the role of ${Roles.user}`);
    res.send(req.user + " is elgible to get the details");
})
router.get('/refresh',refresh)









module.exports=router;