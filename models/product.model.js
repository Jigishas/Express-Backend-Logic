const mongoose= require('mongoose');
const url= "mongodb+srv://Admin:J1234@plp.fedrmf0.mongodb.net/productdb?retryWrites=true&w=majority&appName=plp"; 

const productSchema= new mongoose.Schema({
    name:{type:String, required: true, unique: true},
    price: {type: Number, required: true},
    brand: {type:String, required: true},
    category: {type:String, required: true},
   
    
},
    {
    timestamps: true
    }
);
const product= mongoose.model('Product', productSchema);
module.exports= product;