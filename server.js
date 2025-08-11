require('dotenv').config();
require('./config/db');
const morgan=require('morgan');
const logger=require('./utils/logs');
const logger2=require('./utils/customLogs');
const express= require('express');
const app=express();
const cookie_parser= require('cookie-parser');
const cors=require('cors');
const helmet=require('helmet');
const rateLimit=require('express-rate-limit');

//rate limit config
const limiter= rateLimit({
    windowMs:3*60*1000,
    max:100,
    standardHeaders:true,
    legacyHeaders:false
})

//DEFINING MIDDLEWARES
app.use(helmet());
app.use(cors({
    origin:'*',
    methods: ['GET', 'POST', 'DELETE', 'PUT'],
}))
app.use(limiter);
app.use(morgan("dev"));
app.use(express.json({limit:'10kb'}));
app.use(cookie_parser());
app.use(express.urlencoded({extended:true}));

//DEFINING ROUTES OF DIFFERENT FUNCTIONALITIES
app.use('/auth',require('./routes/auth'));

app.get('/',(req,res)=>{
logger2.info("this is you on the first route at the server");
res.send("hello");
}
)


app.use((err,req,res,next)=>{
    logger.error(`the error that caught is: ${err.message}`)
    res.json({message:err.message});
});
const PORT= process.env.PORT || 3000
app.listen(PORT,()=>console.log("server is listening on the port: ",PORT));