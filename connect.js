const {MongoClient} = require('mongodb');
//const url= "mongodb://localhost:27017/express";
const express= require('express');
const product= require('./models/product.model');
const { default: mongoose } = require('mongoose');

const app=express();
const port=3000;
const MONGO_URI= 'mongodb+srv://Admin:J1234@plp.fedrmf0.mongodb.net/productdb?retryWrites=true&w=majority&appName=plp'
//const collection= db.collection('test');


//middleware
app.use(express.json());

app.post('/products', async (req,res)=>{

    try{
        await product.create(req.body);
        //res.status(201).json({message: "data inserted successfully"});
        //res.send(req.body);

    }
    catch(error){
        res.status(500).json({message: error.message});
    }
    const user= req.body;
    console.log(user)
    
});

    

   


async function connectDB(MONGO_URI){
    try{
    await mongoose.connect(MONGO_URI)
    app.listen(port, (req,res)=>{
    console.log(`app is listening on port:${port}`);
    console.log(`http://localhost:${port}`);
}) 
       
    console.log("connected succesfully");
}
    catch(error){
        console.log(error)
    };
    

}
connectDB(MONGO_URI);