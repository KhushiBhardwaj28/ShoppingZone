//file name of model should be in capital letter in order to differnetiate it just a practice not compulsion
//yha sirf hmne schema aur model banaya h 
const mongoose=require('mongoose');
const Review = require('./Review'); 
const productSchema = new mongoose.Schema({
    name:{
        type:String,
        trim:true,
        required:true
    },
    img:{
        type:String,
        trim:true
    },
    price:{
        type:Number,
        min:0,
        required:true
    },
    desc:{
        type:String,
        trim:true
    },
    //ek product ke bahut sre reviews ho skte h isliye array
    reviews:[
        {
            type: mongoose.Schema.Types.ObjectId,
            ref:'Review'  //review ke model ki bt kr rhe h
            //objectid review ke schema se uthani h jo hr product ke review ko uniquely identify krega and reviews can be many for a product
        }
    ],
    //particular product kiska h 
    author:{
        type: mongoose.Schema.Types.ObjectId,
        ref:'User'
    }
});


//middleware jo behind he scene mongodb operations karwane par use hota h and iske andr pre and post middleware hote h which 
// are basically used over the schema and before the model


//ye middleware tb triggre hoga jb deleetwle route m hmne findbyidanddelete use kiya h
productSchema.post('findOneAndDelete',async function(product){
    if(product.reviews.length>0){
        await Review.deleteMany({_id:{$in:product.reviews}})
    }
})



let Product=mongoose.model('Product',productSchema);

module.exports=Product;