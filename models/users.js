const  mongoose= require('mongoose');
const {Schema}= mongoose;

const userSchema= new Schema({
    name:{type:String,required:true},
    email:{type:String,default:"hello@gmail.com"},
    password:{type:String,required:true},
    date:{type:Date,default:Date.now},
    roles:{
     type:[Number],
     default:[100]
    },
    refreshToken:String
},{
    methods: function withSameName(cb){
        return mongoose.model('User').find({name:this.name},cb);
    }
})



module.exports= mongoose.model('User',userSchema);