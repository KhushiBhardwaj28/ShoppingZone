const mongoose=require('mongoose');
const passportLocalMongoose=require('passport-local-mongoose');
const userSchema = new mongoose.Schema({
    //userschema m username aur password hme add krne ki jarurt nhi h PLM apnyp add kr dega
    email:{
        type:String,
        required:true,
        trim:true
    },role:{
        type:String,
        required:true
    },
    cart:[
        {
            type: mongoose.Schema.Types.ObjectId , 
            ref: 'Product'
        }
    ]
});
//schema ke bd aur model se pehele use hoga
userSchema.plugin(passportLocalMongoose);

let User=mongoose.model('User',userSchema);

module.exports=User;